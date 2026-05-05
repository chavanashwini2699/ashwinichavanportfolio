import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaEnvelope, FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa'
import { personalInfo, socialLinks } from '../utils/constants'
import { containerVariants, itemVariants } from '../utils/animations'

const About = () => {

  const skills = [
    'MERN Stack Development',
    'RESTful API Design',
    'Database Management',
    'Version Control (Git)',
    'Cloud Deployment',
    'Agile Development',
    'Code Review',
    'Performance Optimization'
  ]

  return (
    <div className="min-h-screen bg-gray-900 py-20">
      <div className="container-max section-padding">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Passionate about creating innovative solutions and building scalable applications
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Profile Image & Info */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Profile Image */}
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative w-80 h-80 mx-auto lg:mx-0"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl blur-xl opacity-30" />
                  <div className="relative w-full h-full bg-gray-800 rounded-2xl overflow-hidden border border-gray-700">
                    <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto">
                          <span className="text-white font-bold text-2xl">AC</span>
                        </div>
                        <div>
                          <h3 className="text-white font-semibold text-lg">{personalInfo.name}</h3>
                          <p className="text-gray-400 text-sm">{personalInfo.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Contact Info */}
              <div className="space-y-4">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-3 text-gray-300"
                >
                  <FaMapMarkerAlt className="w-5 h-5 text-primary-400" />
                  <span>{personalInfo.location}</span>
                </motion.div>
                
                <motion.a
                  href={socialLinks.email}
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-3 text-gray-300 hover:text-primary-400 transition-colors"
                >
                  <FaEnvelope className="w-5 h-5 text-primary-400" />
                  <span>{personalInfo.email}</span>
                </motion.a>

                <div className="flex items-center space-x-4 pt-4">
                  <motion.a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-lg bg-gray-800 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 transition-all duration-300"
                  >
                    <FaLinkedin className="w-5 h-5" />
                  </motion.a>
                  
                  <motion.a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-lg bg-gray-800 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 transition-all duration-300"
                  >
                    <FaGithub className="w-5 h-5" />
                  </motion.a>
                  
                  <motion.a
                    href="/resume.pdf"
                    download
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-lg bg-gray-800 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 transition-all duration-300"
                  >
                    <FaDownload className="w-5 h-5" />
                  </motion.a>
                </div>
              </div>
            </motion.div>

            {/* About Content */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* About Text */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white">Who I Am</h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  {personalInfo.about}
                </p>
              </div>

              {/* Key Skills */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Key Expertise</h3>
                <div className="grid grid-cols-2 gap-3">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 5 }}
                      className="flex items-center space-x-2 p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors"
                    >
                      <div className="w-2 h-2 bg-primary-400 rounded-full" />
                      <span className="text-gray-300 text-sm">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Experience Summary */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Experience Summary</h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-semibold">MERN Stack Developer</h4>
                      <span className="text-primary-400 text-sm">Mar 2024 - Present</span>
                    </div>
                    <p className="text-gray-400 text-sm">
                      Building scalable web applications with focus on performance and user experience
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-semibold">MERN Stack Intern</h4>
                      <span className="text-primary-400 text-sm">Sep 2023 - Mar 2024</span>
                    </div>
                    <p className="text-gray-400 text-sm">
                      Gained hands-on experience in full-stack development and modern web technologies
                    </p>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-lg bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border border-primary-500/20"
              >
                <h4 className="text-white font-semibold mb-2">Let's Work Together</h4>
                <p className="text-gray-400 text-sm mb-4">
                  I'm always open to discussing new opportunities and interesting projects.
                </p>
                <motion.a
                  href="/contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors text-sm font-medium"
                >
                  <span>Get In Touch</span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About
