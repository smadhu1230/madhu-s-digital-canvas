import { ArrowUpRight, Github, Linkedin, Mail, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";

const socialLinks = [
  { name: "Email", icon: <Mail size={20}/>, href: "mailto:12282madhu@gmail.com", label: "12282madhu@gmail.com" },
  { name: "LinkedIn", icon: <Linkedin size={20}/>, href: "https://www.linkedin.com/in/madhumitha-s-18f/", label: "linkedin.com/in/madhumitha-s-18f" },
  { name: "GitHub", icon: <Github size={20}/>, href: "https://github.com/smadhu1230", label: "github.com/smadhu1230" },
];

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      // Netlify detects the matching static contact form in public/contact.html.
      const body = new URLSearchParams();
      new FormData(form).forEach((value, key) => { if (typeof value === "string") body.append(key, value); });
      const response = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
      if (!response.ok) throw new Error("Form submission failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 contact-section">
      <div className="container contact-layout">
        <div className="contact-intro">
          <p className="section-kicker">Get in touch</p>
          <h2 className="section-title">Let's build <span className="text-primary">something.</span></h2>
          <p className="section-subtitle">Have a project in mind or want to collaborate? I'd love to hear about it.</p>
          <div className="contact-links">
            {socialLinks.map(link => (
              <a className="contact-link card-glow" key={link.name} href={link.href} target={link.name === "Email" ? undefined : "_blank"} rel="noopener noreferrer">
                <span className="contact-icon">{link.icon}</span>
                <span className="contact-link-body"><small>{link.name}</small><strong>{link.label}</strong></span>
                <ArrowUpRight size={18} className="shrink-0"/>
              </a>
            ))}
          </div>
        </div>
        <div className="contact-form-card reveal-item">
          <h3>Send a message</h3>
          <form name="contact" method="POST" action="/" data-netlify="true" onSubmit={handleSubmit} className="contact-form">
            <input type="hidden" name="form-name" value="contact"/>
            <p hidden aria-hidden="true"><label>Leave empty <input name="bot-field" tabIndex={-1} autoComplete="off"/></label></p>
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" type="text" placeholder="Your name" autoComplete="name" required/>
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required/>
            <label htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" placeholder="Tell me about your project..." rows={6} required/>
            <button className="hero-button hero-button-primary w-full" type="submit" disabled={status === "sending"}>{status === "sending" ? <><Loader2 className="animate-spin" size={18}/> Sending…</> : <>Send message <Send size={18}/></>}</button>
            {status === "sent" && <p role="status" className="form-message text-secondary"><CheckCircle2 size={18}/> Thank you! Your message has been submitted.</p>}
            {status === "error" && <p role="alert" className="form-message text-primary"><AlertCircle size={18}/> Could not submit the message. Please retry or email me directly.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
