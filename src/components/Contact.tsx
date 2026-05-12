import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Github, Linkedin } from "lucide-react";
import { Section } from "./Section";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <Section
      id="contact"
      eyebrow="Let's connect"
      title="Get in touch"
      subtitle="Have an opportunity, a project idea, or just want to say hi? I'd love to hear from you."
    >
      <div className="grid md:grid-cols-5 gap-6">
        <div className="md:col-span-2 space-y-4">
          {[
            { Icon: Mail, label: "Email", value: "srilathasamanthapudi225@gmail.com" },
            { Icon: Phone, label: "Phone", value: "+91 9666816849" },
            { Icon: MapPin, label: "Location", value: "Andhra Pradesh, India" },
          ].map((c) => (
            <div key={c.label} className="glass glow-hover rounded-2xl p-5 flex items-center gap-4">
              <div className="size-11 rounded-xl btn-gradient grid place-items-center">
                <c.Icon className="size-4 text-primary-foreground" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">{c.label}</div>
                <div className="font-medium text-sm truncate">{c.value}</div>
              </div>
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            {[
              { Icon: Github, href: "https://github.com/Srilathasamantapudi" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/srilatha-samantapudi" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass glow-hover size-11 rounded-full grid place-items-center"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>

        </div>

        <motion.form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            setTimeout(() => setSent(false), 3000);
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="md:col-span-3 glass rounded-3xl p-7 space-y-4"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Name" type="text" />
            <Field label="Email" type="email" />
          </div>
          <Field label="Subject" type="text" />
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Message</label>
            <textarea
              required
              rows={5}
              className="mt-2 w-full bg-background/40 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary transition-all resize-none"
              placeholder="Tell me about your project..."
            />
          </div>
          <button
            type="submit"
            className="btn-gradient w-full py-3 rounded-full font-semibold inline-flex items-center justify-center gap-2"
          >
            {sent ? "Message sent ✨" : (<><Send className="size-4" /> Send Message</>)}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({ label, type }: { label: string; type: string }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{label}</label>
      <input
        required
        type={type}
        className="mt-2 w-full bg-background/40 border border-border rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary transition-all"
        placeholder={label}
      />
    </div>
  );
}
