import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ShoppingCart, BarChart3, Brain, ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation();

  const projects = [
    {
      title: "Ecommerce Website",
      description: "Built a dynamic shopping platform with authentication, product catalog, cart & secure checkout. Implemented CRUD operations for product management.",
      icon: ShoppingCart,
      gradient: "from-red-500 to-blue-600",
      tags: ["PHP", "MySQL", "CSS"],
      tagColors: ["bg-blue-100 text-blue-800", "bg-green-100 text-green-800", "bg-purple-100 text-purple-800"],
      githubUrl: "#",
    },
    {
      title: "Superstore Data Analysis Dashboard",
      description: "Performed data cleaning, EDA, and visualizations using Pandas, Matplotlib, Seaborn. Built an interactive Power BI dashboard with KPIs and insights.",
      icon: BarChart3,
      gradient: "from-blue-500 to-purple-600",
      tags: ["Python", "Power BI", "Pandas"],
      tagColors: ["bg-yellow-100 text-yellow-800", "bg-blue-100 text-blue-800", "bg-red-100 text-red-800"],
      githubUrl: "#",
    },
    {
      title: "Handwritten Character Recognition",
      description: "Developed a CNN-based deep learning model to classify handwritten characters. Achieved high accuracy on MNIST/EMNIST dataset.",
      icon: Brain,
      gradient: "from-blue-500 to-red-600",
      tags: ["TensorFlow", "CNN", "Keras"],
      tagColors: ["bg-orange-100 text-orange-800", "bg-red-100 text-red-800", "bg-purple-100 text-purple-800"],
      githubUrl: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-r from-slate-50 to-blue-50" data-testid="projects-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-poppins font-bold text-gray-900 mb-4" data-testid="projects-title">
            Featured Projects
          </h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
          <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto" data-testid="projects-description">
            Here are some of my recent projects that showcase my skills and experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="project-card bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
              data-testid={`project-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className={`bg-gradient-to-br ${project.gradient} h-48 flex items-center justify-center`}>
                <project.icon className="text-white w-16 h-16" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-poppins font-semibold text-gray-900 mb-3" data-testid={`project-title-${project.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed" data-testid={`project-description-${project.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tag}
                      className={`${project.tagColors[tagIndex]} px-3 py-1 rounded-full text-xs font-medium`}
                      data-testid={`project-tag-${tag.toLowerCase()}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.githubUrl}
                  className="inline-flex items-center text-primary hover:text-secondary font-medium transition-colors"
                  data-testid={`project-github-link-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Github className="mr-2 w-4 h-4" />
                  View on GitHub
                  <ExternalLink className="ml-2 w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
