import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Section } from "./Section";
import tastio from "@/assets/tastio.png";
import guardianos from "@/assets/guardianos.png";

const projects = [
  {
    title: "GuardianOS",
    desc: "Developed a next-generation emergency response system with real-time GPS tracking, intelligent SOS escalation, and automated safety check-ins to ensure faster and more reliable personal safety response.",
    tags: ["React", "Firebase", "GPS APIs", "Firestore"],
    gradient: "from-rose-300/60 to-pink-300/60",
    live: "https://guardianos-sos.web.app",
    image: guardianos,
  },
  {
    title: "Tastio",
    desc: "Developed a responsive food ordering platform featuring real-time search, smooth UI interactions, and seamless cart functionality for an enhanced user experience.",
    tags: ["React", "JavaScript", "CSS", "UI/UX"],
    gradient: "from-pink-300/60 to-purple-300/60",
    live: "https://tastio-nine.vercel.app/",
    image: tastio,
  },


  {
    title: "CareerPath Navigator",
    desc: "A career guidance system that helps students discover suitable paths through personalized roadmaps, quizzes, and learning resources.",
    tags: ["React", "Node.js", "APIs", "MongoDB"],
    gradient: "from-purple-300/60 to-blue-300/60",
  },
];


export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects I'm proud of"
      subtitle="A glimpse into the products I've designed and built."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass rounded-3xl overflow-hidden group"
          >
            <div className={`relative aspect-video bg-gradient-to-br ${p.gradient} overflow-hidden`}>
              {p.image && (
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 group-hover:opacity-70 transition-opacity"
                />
              )}
              <div className="absolute inset-0 grid place-items-center font-display text-3xl font-bold text-white/90 drop-shadow-lg">
                {p.title}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>

            <div className="p-6">
              <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full bg-accent/50 text-accent-foreground">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex gap-2">
                <a
                  href={p.live || "#"}
                  target={p.live ? "_blank" : undefined}
                  rel={p.live ? "noopener noreferrer" : undefined}
                  className="btn-gradient px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="size-3.5" /> Live
                </a>

                <a href="#" className="glass glow-hover px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5">
                  <Github className="size-3.5" /> Code
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
