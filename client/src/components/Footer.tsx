import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/SumaNangina",
      label: "GitHub",
      hoverColor: "hover:bg-primary",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/sumanangina",
      label: "LinkedIn",
      hoverColor: "hover:bg-secondary",
    },
    {
      icon: Mail,
      href: "mailto:sumanangina10@gmail.com",
      label: "Email",
      hoverColor: "hover:bg-accent",
    },
  ];

  const quickLinks = [
    { href: "#about", label: "About Me" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  const technologies = [
    "React & Node.js",
    "Python & Machine Learning",
    "Data Analysis & Visualization",
    "Full-Stack Development",
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12" data-testid="footer">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div data-testid="footer-brand">
            <h3 className="text-2xl font-poppins font-bold gradient-text mb-4" data-testid="footer-brand-title">
              SumaSri Nangina
            </h3>
            <p className="text-gray-300 mb-4" data-testid="footer-brand-description">
              Full-Stack Developer passionate about creating innovative solutions through code and data.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center ${link.hoverColor} transition-colors`}
                  aria-label={link.label}
                  data-testid={`footer-social-${link.label.toLowerCase()}`}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div data-testid="footer-quick-links">
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-quick-links-title">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-300 hover:text-white transition-colors text-left"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div data-testid="footer-technologies">
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-technologies-title">Technologies</h4>
            <ul className="space-y-2">
              {technologies.map((tech, index) => (
                <li key={tech} data-testid={`footer-tech-${index}`}>
                  <span className="text-gray-300">{tech}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center" data-testid="footer-copyright">
          <p className="text-gray-400">
            © {currentYear} SumaSri Nangina. All rights reserved. Built with{" "}
            <Heart className="inline w-4 h-4 text-red-500 mx-1" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
