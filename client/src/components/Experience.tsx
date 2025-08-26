import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Briefcase, Award, Database, Cloud, Wifi, Bot } from "lucide-react";

export default function Experience() {
  const { ref, isVisible } = useScrollAnimation();

  const experiences = [
    {
      title: "Web Development Intern",
      company: "EI Systems",
      period: "May 2025 – Jul 2025",
      color: "primary",
      description: [
        "Designed & deployed responsive web apps with React, Node.js, Express, MongoDB/MySQL",
        "Integrated APIs and worked with real-world full-stack development workflows",
      ],
    },
    {
      title: "Machine Learning Intern",
      company: "AICTE Virtual",
      period: "May 2024 – Jul 2024",
      color: "secondary",
      description: [
        "Built & trained ML models for regression, classification & clustering",
        "Used NumPy, Pandas, Scikit-learn for data processing and analysis",
      ],
    },
  ];

  const certifications = [
    {
      title: "Data Science for Engineers",
      organization: "NPTEL",
      icon: Database,
      borderColor: "border-blue-500",
      iconColor: "text-blue-600",
      orgColor: "text-blue-600",
    },
    {
      title: "Cloud Computing",
      organization: "NPTEL",
      icon: Cloud,
      borderColor: "border-green-500",
      iconColor: "text-green-600",
      orgColor: "text-green-600",
    },
    {
      title: "Internet of Things",
      organization: "NPTEL",
      icon: Wifi,
      borderColor: "border-purple-500",
      iconColor: "text-purple-600",
      orgColor: "text-purple-600",
    },
    {
      title: "Artificial Intelligence",
      organization: "AICTE",
      icon: Bot,
      borderColor: "border-red-500",
      iconColor: "text-red-600",
      orgColor: "text-red-600",
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-l from-blue-50 to-red-50" data-testid="experience-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-poppins font-bold text-gray-900 mb-4" data-testid="experience-title">
            Experience & Certifications
          </h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-poppins font-semibold text-gray-900 mb-8 flex items-center" data-testid="experience-subtitle">
              <Briefcase className="text-primary mr-3 w-8 h-8" />
              Experience
            </h3>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className={`relative pl-8 border-l-2 ${exp.color === 'primary' ? 'border-primary' : 'border-secondary'}`}
                  data-testid={`experience-${exp.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className={`absolute -left-2 w-4 h-4 ${exp.color === 'primary' ? 'gradient-bg' : 'bg-secondary'} rounded-full`}></div>
                  <div className="bg-white p-6 rounded-xl shadow-md">
                    <h4 className="text-lg font-semibold text-gray-900" data-testid={`experience-title-${index}`}>{exp.title}</h4>
                    <p className={`${exp.color === 'primary' ? 'text-primary' : 'text-secondary'} font-medium`} data-testid={`experience-company-${index}`}>{exp.company}</p>
                    <p className="text-sm text-gray-500 mb-3" data-testid={`experience-period-${index}`}>{exp.period}</p>
                    <ul className="text-gray-600 text-sm space-y-1">
                      {exp.description.map((item, itemIndex) => (
                        <li key={itemIndex} data-testid={`experience-description-${index}-${itemIndex}`}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-poppins font-semibold text-gray-900 mb-8 flex items-center" data-testid="certifications-subtitle">
              <Award className="text-accent mr-3 w-8 h-8" />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className={`bg-white p-6 rounded-xl shadow-md border-l-4 ${cert.borderColor}`}
                  data-testid={`certification-${cert.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex items-center">
                    <cert.icon className={`${cert.iconColor} w-8 h-8 mr-4`} />
                    <div>
                      <h4 className="font-semibold text-gray-900" data-testid={`certification-title-${index}`}>{cert.title}</h4>
                      <p className={`${cert.orgColor} font-medium`} data-testid={`certification-org-${index}`}>{cert.organization}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
