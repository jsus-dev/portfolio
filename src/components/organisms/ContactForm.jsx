import { useRef, useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Send, TriangleAlert } from "lucide-react";
import { links, profile } from "@/data/profile";
import Button from "../atoms/Button";
import Input from "../atoms/Input";
import Text from "../atoms/Text";
import Reveal from "../molecules/Reveal";
import SectionTitle from "../molecules/SectionTitle";
import SocialLinks from "../molecules/SocialLinks";

// Clave gratuita de https://web3forms.com (se pone en el archivo .env, ver README)
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
// Sitekey pública y compartida que Web3Forms indica para el plan gratuito (no es un secreto)
const HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

const contactInfo = [
  { icon: Mail, label: "Email", value: profile.email, href: links.email },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with me", href: links.whatsapp },
  { icon: MapPin, label: "Location", value: profile.location },
];

function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error | captcha
  const [captchaToken, setCaptchaToken] = useState("");
  const captchaRef = useRef(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    // Sin clave configurada: abre el correo del visitante con el mensaje listo
    if (!WEB3FORMS_KEY) {
      const subject = encodeURIComponent(`Portfolio contact from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name} · ${data.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    // Sin captcha resuelto no se envía (Web3Forms también lo rechazaría)
    if (!captchaToken) {
      setStatus("captcha");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: WEB3FORMS_KEY,
          "h-captcha-response": captchaToken,
          subject: `New message from ${data.name} (jsus.dev)`,
          from_name: "jsus.dev portfolio",
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      // Cada token sirve una sola vez: se reinicia el captcha tras cada intento
      captchaRef.current?.resetCaptcha();
      setCaptchaToken("");
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-[#0b0d12] py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-8">
            <SectionTitle eyebrow="Contact" title="Let's work together" ghost="Hello" className="mb-0" />
            <Text className="max-w-xl">
              Do you have a project in mind or an open position on your team? I&apos;d love to hear how I can
              help. Send me a message and I&apos;ll get back to you within 24 hours.
            </Text>

            <ul className="flex flex-col gap-4">
              {contactInfo.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--blue-accent)]/15 text-[var(--blue-light)]">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="code block text-xs uppercase tracking-widest text-[var(--light-gray)]/70">
                        {label}
                      </span>
                      <span className="text-white">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-4 rounded-xl transition-opacity hover:opacity-80"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <SocialLinks />
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#141720] p-6 md:p-8"
            >
              {/* Campo trampa contra bots (invisible) */}
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

              <Input id="name" name="name" label="Full name" placeholder="John Doe" required autoComplete="name" />
              <Input
                id="email"
                name="email"
                type="email"
                label="Email"
                placeholder="john@company.com"
                required
                autoComplete="email"
              />
              <Input
                id="message"
                name="message"
                as="textarea"
                rows={6}
                label="Message"
                placeholder="Tell me about your project or role..."
                required
              />

              {WEB3FORMS_KEY && (
                <div className="flex justify-center">
                  <HCaptcha
                    ref={captchaRef}
                    sitekey={HCAPTCHA_SITEKEY}
                    reCaptchaCompat={false}
                    theme="dark"
                    onVerify={(token) => {
                      setCaptchaToken(token);
                      setStatus((s) => (s === "captcha" ? "idle" : s));
                    }}
                    onExpire={() => setCaptchaToken("")}
                  />
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                icon={status === "sending" ? Loader2 : Send}
                disabled={status === "sending"}
                className={status === "sending" ? "[&_svg]:animate-spin" : ""}
              >
                {status === "sending" ? "Sending..." : "Send message"}
              </Button>

              <p className="-mt-2 text-center text-xs text-[var(--light-gray)]/70">
                Your data will only be used to reply to your message.
              </p>

              <div aria-live="polite">
                {status === "success" && (
                  <p className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 size={18} aria-hidden="true" /> Thanks! Your message was sent.
                  </p>
                )}
                {status === "captcha" && (
                  <p className="flex items-center gap-2 text-amber-400">
                    <TriangleAlert size={18} aria-hidden="true" /> Please complete the captcha before sending.
                  </p>
                )}
                {status === "error" && (
                  <p className="flex items-center gap-2 text-red-400">
                    <TriangleAlert size={18} aria-hidden="true" /> Something went wrong. Please email me directly.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
