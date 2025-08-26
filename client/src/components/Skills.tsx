import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Code, Layers, Wrench } from "lucide-react";

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();

  const skillCategories = [
    {
      title: "Languages",
      icon: Code,
      skills: [
        { name: "Java", icon: "☕" },
        { name: "Python", icon: "🐍" },
        { name: "JavaScript", icon: "📦" },
        { name: "TypeScript", icon: "📘" },
        { name: "SQL", icon: "🗄️" },
        { name: "R", icon: "📊" },
        { name: "HTML/CSS", icon: "🌐" },
      ],
    },
    {
      title: "Frameworks & Libraries",
      icon: Layers,
      skills: [
        { name: "React", icon: "⚛️" },
        { name: "Node.js", icon: "🟢" },
        { name: "Express.js", icon: "🚀" },
        { name: "TensorFlow", icon: "🧠" },
        { name: "Keras", icon: "🤖" },
        { name: "Scikit-learn", icon: "🔬" },
        { name: "PyTorch", icon: "🔥" },
        { name: "FastAPI", icon: "⚡" },
      ],
    },
    {
      title: "Tools & Platforms",
      icon: Wrench,
      skills: [
        { name: "Git", icon: "📋" },
        { name: "GitHub", icon: "🐙" },
        { name: "Power BI", icon: "📈" },
        { name: "Jupyter Notebook", icon: "📓" },
        { name: "Google Colab", icon: "🔍" },
        { name: "VS Code", icon: "💻" },
        { name: "Google Cloud Platform", icon: "☁️" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-l from-red-50 to-slate-50" data-testid="skills-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-poppins font-bold text-gray-900 mb-4" data-testid="skills-title">
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
          <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto" data-testid="skills-description">
            Here are the technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              data-testid={`skill-category-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <h3 className="text-2xl font-poppins font-semibold text-gray-900 mb-6 text-center flex items-center justify-center">
                <category.icon className="text-primary mr-3 w-8 h-8" />
                {category.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.2 + skillIndex * 0.05 }}
                    className="skill-badge bg-white px-6 py-3 rounded-full shadow-md border-2 border-gray-100 font-medium text-gray-700 hover:border-primary hover:text-primary transition-all"
                    data-testid={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
                  >
                    <span className="mr-2">{skill.icon}</span>
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
