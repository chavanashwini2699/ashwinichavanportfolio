import { motion } from 'framer-motion'
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaAward } from 'react-icons/fa'
import { containerVariants, itemVariants } from '../utils/animations'

const Education = () => {

  const education = {
    degree: 'MBA (Information Technology)',
    university: 'Savitribai Phule Pune University',
    year: '2023',
    location: 'Pune, Maharashtra',
    project: 'Medicine Management System',
    description: 'Developed a comprehensive medicine management system as part of the final year project, focusing on inventory management, supplier tracking, and automated reporting features.',
    achievements: [
      'Specialized in Information Technology Management',
      'Completed comprehensive project on Medicine Management System',
      'Gained expertise in system analysis and design',
      'Developed strong foundation in business and technology integration'
    ],
    skills: [
      'System Analysis & Design',
      'Database Management',
      'Project Management',
      'Business Process Optimization',
      'Technology Integration',
      'Strategic Planning'
    ]
  }

  const certifications = [
    {
      title: 'MERN Stack Development',
      issuer: 'Online Platform',
      year: '2023',
      description: 'Comprehensive full-stack development certification'
    },
    {
      title: 'React.js Advanced Concepts',
      issuer: 'Udemy',
      year: '2023',
      description: 'Advanced React patterns and best practices'
    },
    {
      title: 'Node.js Backend Development',
      issuer: 'Coursera',
      year: '2023',
      description: 'Server-side development with Node.js and Express'
    }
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
              <span className="gradient-text">Education</span> & Learning
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              My academic background and continuous learning journey
            </p>
          </motion.div>

          {/* Main Education */}
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-secondary-500" />
              
              {/* Education Card */}
              <div className="relative pl-16">
                {/* Timeline Node */}
                <div className="absolute left-6 top-8 w-4 h-4 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full border-4 border-gray-900" />
                
                {/* Content */}
                <motion.div
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-xl bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-primary-500/50 transition-all duration-300"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 rounded-lg bg-primary-500/20">
                        <FaGraduationCap className="w-6 h-6 text-primary-400" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">{education.degree}</h3>
                        <p className="text-primary-400 font-medium text-lg">{education.university}</p>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="flex items-center space-x-3">
                      <FaCalendarAlt className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-300">Graduated: {education.year}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FaMapMarkerAlt className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-300">{education.location}</span>
                    </div>
                  </div>

                  {/* Project */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white mb-3 flex items-center space-x-2">
                      <FaAward className="w-5 h-5 text-accent-400" />
                      <span>Final Year Project</span>
                    </h4>
                    <div className="p-4 rounded-lg bg-gray-700/50 border border-gray-600">
                      <h5 className="text-white font-medium mb-2">{education.project}</h5>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {education.description}
                      </p>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Key Achievements</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {education.achievements.map((achievement, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start space-x-2"
                        >
                          <span className="w-2 h-2 bg-primary-400 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{achievement}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Skills Gained */}
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Skills Developed</h4>
                    <div className="flex flex-wrap gap-2">
                      {education.skills.map((skill, index) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1 bg-gray-700 hover:bg-primary-500/20 text-gray-300 hover:text-primary-400 rounded-full text-sm transition-all duration-300"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Professional Certifications</h3>
              <p className="text-gray-400">Continuous learning and skill development</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-xl bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-primary-500/50 transition-all duration-300"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 rounded-lg bg-secondary-500/20">
                      <FaAward className="w-5 h-5 text-secondary-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{cert.title}</h4>
                      <p className="text-gray-400 text-sm">{cert.issuer}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm mb-3">{cert.description}</p>
                  <span className="text-primary-400 text-sm font-medium">{cert.year}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Learning Philosophy */}
          <motion.div
            variants={itemVariants}
            className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-gray-800/50 to-gray-800/30 border border-gray-700"
          >
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold text-white">Learning Philosophy</h3>
              <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
                I believe in continuous learning and staying updated with the latest technologies. 
                My MBA in Information Technology provided me with a strong foundation in business 
                processes and technology integration, while my self-directed learning in web 
                development has equipped me with practical skills to build real-world applications.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Continuous Learning', 'Practical Application', 'Industry Trends', 'Best Practices'].map((principle) => (
                  <span
                    key={principle}
                    className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-700"
                  >
                    {principle}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Education
