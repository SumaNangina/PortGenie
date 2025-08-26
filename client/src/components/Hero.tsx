import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Download, Rocket } from "lucide-react";
import indoorPortraitPath from "@assets/6262e0e9-bdb1-450c-b821-6ef503ff08a0_1756203686523.jpg";

export default function Hero() {
  const { ref, isVisible } = useScrollAnimation();

  const handleViewProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDownloadResume = () => {
    // Create a link element and trigger download
    const link = document.createElement('a');
    link.href = '/SumaSri_Nangina_Resume.pdf';
    link.download = 'SumaSri_Nangina_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="hero" className="pt-20 min-h-screen flex items-center gradient-bg" data-testid="hero-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-poppins font-bold text-white mb-6" data-testid="hero-title">
              Hi, I'm <span className="text-cyan-300">SumaSri</span>
            </h1>
            <h2 className="text-xl sm:text-2xl text-gray-100 mb-8 font-inter" data-testid="hero-subtitle">
              Full-Stack Developer | Data Analyst | AI Enthusiast
            </h2>
            <p className="text-lg text-gray-50 mb-10 max-w-2xl" data-testid="hero-description">
              Passionate Computer Science student building innovative solutions with React, Python, and AI technologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={handleViewProjects}
                className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
                data-testid="button-view-projects"
              >
                <Rocket className="mr-2 h-5 w-5" />
                View Projects
              </button>
              <button
                onClick={handleDownloadResume}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors flex items-center justify-center"
                data-testid="button-download-resume"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <img
                  src={indoorPortraitPath}
                  alt="SumaSri Nangina - Professional Portrait"
                  className="w-full h-full object-cover scale-110 object-top"
                  data-testid="hero-profile-image"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 gradient-bg rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
