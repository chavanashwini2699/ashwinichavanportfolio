import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaEnvelope, FaHeart } from 'react-icons/fa'
import { socialLinks, personalInfo } from '../utils/constants'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <footer className="bg-gray-900/95 border-t border-gray-800">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AC</span>
              </div>
              <span className="text-white font-bold text-xl gradient-text">Ashwini Chavan</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {personalInfo.tagline}
            </p>
            <div className="flex items-center space-x-4">
              <motion.a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg bg-gray-800 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 transition-all duration-300"
              >
                <FaLinkedin className="w-5 h-5" />
              </motion.a>
              <motion.a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg bg-gray-800 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 transition-all duration-300"
              >
                <FaGithub className="w-5 h-5" />
              </motion.a>
              <motion.a
                href={socialLinks.email}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg bg-gray-800 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 transition-all duration-300"
              >
                <FaEnvelope className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Quick Links</h3>
            <div className="flex flex-col space-y-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-gray-400 hover:text-primary-400 transition-colors duration-300 text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Get In Touch</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-400">
                <span className="text-primary-400">Location:</span> {personalInfo.location}
              </p>
              <p className="text-gray-400">
                <span className="text-primary-400">Email:</span> {personalInfo.email}
              </p>
              <p className="text-gray-400">
                <span className="text-primary-400">Available:</span> Open to opportunities
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm flex items-center">
              © {currentYear} Ashwini Chavan. Made with{' '}
              <FaHeart className="w-4 h-4 text-red-500 mx-1" /> and React
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <span className="text-gray-400">Built with</span>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 bg-gray-800 rounded text-gray-300 text-xs">React</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-gray-300 text-xs">TypeScript</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-gray-300 text-xs">Tailwind</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-gray-300 text-xs">Framer Motion</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

