import { motion } from "framer-motion";
import { Section } from "./Section";
import {
  SiPython, SiCplusplus, SiC, SiJavascript, SiReact, SiHtml5, SiCss3, SiGit, SiGithub, SiMysql,
  SiNodedotjs, SiExpress, SiMongodb, SiSqlite, SiGooglecolab, SiAnaconda,
} from "react-icons/si";
import { FaJava, FaRobot } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const categories = [
  {
    title: "Languages",
    items: [
      { name: "Python", Icon: SiPython },
      { name: "Java", Icon: FaJava },
      { name: "C++", Icon: SiCplusplus },
      { name: "C", Icon: SiC },
      { name: "JavaScript", Icon: SiJavascript },
    ],
  },
  {
    title: "Frontend & Backend",
    items: [
      { name: "React.js", Icon: SiReact },
      { name: "HTML5/CSS3", Icon: SiHtml5 },
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Express.js", Icon: SiExpress },
    ],
  },
  {
    title: "Databases & AI",
    items: [
      { name: "MongoDB", Icon: SiMongodb },
      { name: "MySQL", Icon: SiMysql },
      { name: "SQLite", Icon: SiSqlite },
      { name: "AI/ML", Icon: FaRobot },
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      { name: "Git & GitHub", Icon: SiGithub },
      { name: "VS Code", Icon: VscVscode },
      { name: "Google Colab", Icon: SiGooglecolab },
      { name: "Anaconda", Icon: SiAnaconda },
    ],
  },
];



export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"

      title="Skills & Technologies"
      subtitle="The technologies I work with to bring ideas to life."
    >
      <div className="grid md:grid-cols-2 gap-5">

        {categories.map((cat, ci) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: ci * 0.1 }}
            className="glass rounded-3xl p-6"
          >
            <h3 className="font-display text-xl font-semibold mb-5 text-gradient">{cat.title}</h3>
            <div className="grid grid-cols-2 gap-3">
              {cat.items.map((s) => (
                <div
                  key={s.name}
                  className="glow-hover glass rounded-2xl p-4 flex items-center gap-3 text-sm border border-border/40"
                >
                  <s.Icon className="size-6 text-primary" />
                  <span className="font-medium">{s.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
