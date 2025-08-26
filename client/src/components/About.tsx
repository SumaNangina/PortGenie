import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Code, BarChart3, Brain, GraduationCap } from "lucide-react";
import outdoorPortraitPath from "@assets/20250109_154802_1756203671096.jpg";

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  const highlights = [
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "React, Node.js, Express, MySQL, MongoDB",
      gradient: "from-red-50 to-blue-50",
    },
    {
      icon: BarChart3,
      title: "Data Analysis",
      description: "Python, Power BI, Matplotlib, Seaborn",
      gradient: "from-blue-50 to-purple-50",
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description: "TensorFlow, Keras, CNNs",
      gradient: "from-blue-50 to-red-50",
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "B.Tech CSE (2022-2026)",
      gradient: "from-green-50 to-blue-50",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-r from-white to-blue-50" data-testid="about-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-poppins font-bold text-gray-900 mb-4" data-testid="about-title">
            About Me
          </h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={outdoorPortraitPath}
                  alt="SumaSri Nangina - Outdoor Portrait"
                  className="w-full h-96 object-cover"
                  data-testid="about-portrait-image"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 gradient-bg rounded-full flex items-center justify-center shadow-xl">
                <GraduationCap className="text-white w-12 h-12" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-3xl font-poppins font-semibold text-gray-900 mb-6" data-testid="about-subtitle">
              Passionate <span className="gradient-text">Computer Science</span> Student
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed" data-testid="about-description">
              A passionate Computer Science student (B.Tech, CSE 2022-2026) who loves building full-stack applications,
              analyzing data, and exploring AI-powered solutions. Skilled in React, Python, Java, and Power BI, with
              hands-on experience in web development, machine learning, and data visualization.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className={`bg-gradient-to-br ${highlight.gradient} p-6 rounded-xl`}
                  data-testid={`highlight-${highlight.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex items-center mb-3">
                    <highlight.icon className="text-primary w-6 h-6 mr-3" />
                    <h4 className="font-semibold text-gray-900">{highlight.title}</h4>
                  </div>
                  <p className="text-gray-600 text-sm">{highlight.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
