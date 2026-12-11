import { useEffect, useState } from "react";
import { github } from "@/data/profile";

const CACHE_KEY = "gh-projects-v1";
const CACHE_TTL = 60 * 60 * 1000; // 1 hora: evita el límite de la API sin token

const CATEGORY_TOPICS = ["web", "mobile", "backend", "data", "academic"];

// Nombres "bonitos" para los topics más comunes
const TAG_LABELS = {
  react: "React", vue: "Vue", vuejs: "Vue", javascript: "JavaScript", typescript: "TypeScript",
  tailwind: "Tailwind", tailwindcss: "Tailwind", bootstrap: "Bootstrap", html: "HTML", css: "CSS",
  python: "Python", flask: "Flask", fastapi: "FastAPI", java: "Java", "spring-boot": "Spring Boot",
  springboot: "Spring Boot", kotlin: "Kotlin", android: "Android", php: "PHP", laravel: "Laravel",
  postgresql: "PostgreSQL", mysql: "MySQL", firebase: "Firebase", pandas: "Pandas",
};

const prettyName = (name) =>
  name
    .replace(/[-_]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase());

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { time, data } = JSON.parse(raw);
    return Date.now() - time < CACHE_TTL ? data : null;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data }));
  } catch {
    /* localStorage no disponible: no pasa nada */
  }
}

function toProject(repo) {
  const override = github.overrides[repo.full_name] || {};
  const topics = repo.topics || [];
  const categories = topics.filter((t) => CATEGORY_TOPICS.includes(t));
  const tags = topics
    .filter((t) => t !== github.topic && !CATEGORY_TOPICS.includes(t))
    .map((t) => TAG_LABELS[t] || prettyName(t));
  if (tags.length === 0 && repo.language) tags.push(repo.language);

  return {
    id: repo.full_name,
    title: override.title || prettyName(repo.name),
    description: override.description || repo.description || "",
    image:
      override.image ||
      `https://raw.githubusercontent.com/${repo.full_name}/${repo.default_branch}/preview.png`,
    tags,
    categories,
    github: repo.html_url,
    demo: override.demo || repo.homepage || "",
    stars: repo.stargazers_count,
    updated: repo.pushed_at,
  };
}

export function useGithubProjects() {
  const [state, setState] = useState(() => {
    const cached = readCache();
    return { projects: cached || [], loading: !cached, error: null };
  });

  useEffect(() => {
    if (readCache()) return;
    let cancelled = false;

    Promise.all(
      github.users.map((user) =>
        fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`).then((res) => {
          if (!res.ok) throw new Error(`GitHub API ${res.status}`);
          return res.json();
        })
      )
    )
      .then((lists) => {
        const projects = lists
          .flat()
          .filter((repo) => (repo.topics || []).includes(github.topic))
          .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
          .map(toProject);
        writeCache(projects);
        if (!cancelled) setState({ projects, loading: false, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ projects: [], loading: false, error });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
