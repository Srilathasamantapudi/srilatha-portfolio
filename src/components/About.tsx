import { motion } from "framer-motion";
import { GraduationCap, Sparkles, Target, Heart } from "lucide-react";
import { Section } from "./Section";

const items = [
  { Icon: GraduationCap, title: "B.Tech in CSE", text: "Aditya Engineering College (2023–2027). Maintaining a strong CGPA of 9.48/10." },
  { Icon: Heart, title: "Intermediate", text: "Sri Chaitanya Junior College (2021–2023). Achieved 98.2% in MPC." },
];


export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title="Computer Science Engineer & Full Stack Developer"
      subtitle="I’m Srilatha Samantapudi, a passionate Computer Science Engineering student with a strong interest in full stack development and problem-solving. Skilled in Python, C, and Java, I enjoy building clean, responsive, and visually appealing web applications while continuously learning new technologies and improving my technical skills."
    >
      <div className="grid md:grid-cols-2 gap-5">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="glass glow-hover rounded-3xl p-7 flex gap-4"
          >
            <div className="size-12 rounded-2xl btn-gradient grid place-items-center shrink-0">
              <it.Icon className="size-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold">{it.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{it.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-10 text-center text-muted-foreground max-w-3xl mx-auto"
      >
        I’m driven by creativity, innovation, and the excitement of turning ideas into meaningful user experiences. Along with technical expertise, I value teamwork, leadership, and continuous growth as a developer.
      </motion.p>


      <div className="mt-16">

        <h3 className="text-2xl font-display font-semibold mb-6 text-center text-gradient">Internship Experience</h3>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              company: "AIMS Technologies, Kakinada",
              role: "MERN Stack Intern",
              date: "May 2025 – July 2025",
              desc: "Built modern full stack web applications using the MERN stack, focusing on responsive frontend design, API integration, backend development, and creating smooth, user-friendly digital experiences."

            },
            {
              company: "HCL Jigsaw Internship",
              role: "Student Mentor",
              date: "August 2025",
              desc: "Guided students in completing assigned tasks and collaborated with the HCL team for evaluation and support."
            }
          ].map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-6 border-l-4 border-primary"
            >
              <div className="text-xs font-semibold text-primary uppercase tracking-wider">{exp.date}</div>
              <h4 className="text-lg font-semibold mt-1">{exp.role}</h4>
              <div className="text-sm font-medium text-muted-foreground mb-3">{exp.company}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>

  );
}

