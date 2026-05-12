import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";
import profile from "@/assets/profile.png";

const roles = ["CSE Student", "Problem Solver", "Full Stack Developer"];


export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[idx];
    const speed = deleting ? 45 : 90;
    const t = setTimeout(() => {
      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), 1400);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setIdx((i) => (i + 1) % roles.length);
        return;
      }
      setText(current.slice(0, deleting ? text.length - 1 : text.length + 1));
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, idx]);

  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 md:px-10 pt-32 pb-20 overflow-hidden">
      <div className="blob bg-primary/40 size-[420px] -top-20 -left-20" />
      <div className="blob bg-accent/60 size-[380px] top-40 -right-20" style={{ animationDelay: "-6s" }} />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium">
            <span className="size-2 rounded-full bg-primary animate-pulse" />
            Available for opportunities
          </span>
          <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-[1.05]">
            Hi, I'm <br />
            <span className="text-gradient">Srilatha</span>
            <br />
            Samantapudi
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground h-8">
            <span className="text-gradient font-semibold">{text}</span>
            <span className="ml-1 inline-block w-[2px] h-5 align-middle bg-primary animate-pulse" />
          </p>
          <p className="mt-4 text-muted-foreground max-w-md">
            A Computer Science student passionate about crafting modern, user-friendly, and impactful digital experiences while continuously learning, innovating, and growing as a developer.
          </p>


          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-gradient px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2">
              View Projects <ArrowRight className="size-4" />
            </a>
            <a href="#contact" className="glass glow-hover px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2">
              <Mail className="size-4" /> Contact Me
            </a>
            <a href="#" className="glass glow-hover px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2">
              <Download className="size-4" /> Resume
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            {[
              { Icon: Github, href: "https://github.com/Srilathasamantapudi" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/srilatha-samantapudi" },
              { Icon: Mail, href: "#contact" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="glass glow-hover size-10 rounded-full grid place-items-center"
                aria-label="social"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto"
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-full btn-gradient blur-2xl opacity-60" />
            <div className="relative glass rounded-[2.5rem] p-3 size-[320px] md:size-[420px] overflow-hidden">
              <img
                src={profile}
                alt="Srilatha Samantapudi portrait"
                width={420}
                height={420}
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
