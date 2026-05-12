import { motion } from "framer-motion";
import { Trophy, Award, Users, Code2, ExternalLink, Medal } from "lucide-react";
import { Section } from "./Section";
import {
  SiLeetcode, SiCodechef, SiCodeforces, SiGeeksforgeeks,
} from "react-icons/si";

const achievements = [
  { Icon: Trophy, title: "Smart India Hackathon", text: "Participated in Smart India Hackathon, collaborating in a team to design and propose innovative solutions for real-world problem statements at a national-level competition." },
  { Icon: Award, title: "Adobe Hackathon 2025", text: "Adobe Hackathon 2025 participant, exploring innovative solutions through creativity, collaboration, and real-world problem solving." },

  { Icon: Users, title: "Class Representative", text: "Serving as Class Representative, acting as a liaison between students and faculty, coordinating academic activities, and ensuring smooth communication and effective classroom management." },

  { Icon: Medal, title: "Code Carnival Organizer", text: "Co-organized Code Carnival, leading the planning and execution of technical events for the CSE department, ensuring seamless coordination and active student participation." },
];


const profiles = [
  { name: "LeetCode", Icon: SiLeetcode, stat: "200+ solved", color: "text-yellow-500", href: "https://leetcode.com/u/srilathasamanthapudi225/" },
  { name: "CodeChef", Icon: SiCodechef, stat: "1000+ solved", color: "text-amber-700", href: "https://www.codechef.com/users/latha_10" },
  { name: "GeeksForGeeks", Icon: SiGeeksforgeeks, stat: "250+ solved", color: "text-green-600", href: "https://www.geeksforgeeks.org/profile/srilatha04" },
];

const certs = [
  "Python", "Database and SQL", "Java", "Operating Systems", "HTML", "CSS", "JavaScript", "AI Foundation (Infosys)", "NVIDIA Deep Learning",
];


export default function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Growth"
      title="Achievements & Beyond"
      subtitle="A celebration of milestones, coding journeys, and continuous learning."
    >
      {/* Achievements */}
      <div className="grid md:grid-cols-2 gap-5">
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="glass glow-hover rounded-3xl p-6 flex gap-4"
          >
            <div className="size-12 rounded-2xl btn-gradient grid place-items-center shrink-0">
              <a.Icon className="size-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">{a.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{a.text}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Coding profiles */}
      <h3 className="mt-16 mb-6 text-center font-display text-2xl font-semibold text-gradient">
        Coding Profiles
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {profiles.map((p, i) => (
          <motion.a

            key={p.name}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -6 }}
            className="glass glow-hover rounded-2xl p-5 text-center"
          >

            <p.Icon className={`size-8 mx-auto ${p.color}`} />
            <div className="mt-3 font-semibold text-sm">{p.name}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{p.stat}</div>
          </motion.a>
        ))}
      </div>

      {/* Certificates */}
      <h3 className="mt-16 mb-6 text-center font-display text-2xl font-semibold text-gradient">
        Certifications
      </h3>
      <div className="flex flex-wrap justify-center gap-3">
        {certs.map((c, i) => (
          <motion.div
            key={c}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="glass glow-hover px-5 py-2.5 rounded-full text-sm font-medium inline-flex items-center gap-2"
          >
            <Award className="size-3.5 text-primary" />
            {c}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
