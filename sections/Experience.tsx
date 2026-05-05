import { motion } from 'framer-motion'
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa'
import { experiences } from '../utils/constants'
import { containerVariants, itemVariants, timelineVariants } from '../utils/animations'

const Experience = () => {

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
              Work <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              My professional journey in software development
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-secondary-500 to-accent-500 transform md:-translate-x-0.5" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {experiences.map((experience, index) => (
                <motion.div
                  key={experience.id}
                  variants={timelineVariants}
                  className={`relative flex items-start ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 -translate-y-2">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-4 h-4 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full border-4 border-gray-900 shadow-lg"
                    />
                  </div>

                  {/* Content Card */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                  }`}>
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="p-6 rounded-xl bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-primary-500/50 transition-all duration-300"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg bg-primary-500/20">
                            <FaBriefcase className="w-5 h-5 text-primary-400" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-white">{experience.position}</h3>
                            <p className="text-primary-400 font-medium">{experience.company}</p>
                          </div>
                        </div>
                      </div>

                      {/* Duration */}
                      <div className="flex items-center space-x-2 mb-4">
                        <FaCalendarAlt className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-400 text-sm">{experience.duration}</span>
                      </div>

                      {/* Description */}
                      <div className="space-y-3 mb-6">
                        {experience.description.map((desc, descIndex) => (
                          <motion.p
                            key={descIndex}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: descIndex * 0.1 }}
                            className="text-gray-300 leading-relaxed flex items-start space-x-2"
                          >
                            <span className="w-2 h-2 bg-primary-400 rounded-full mt-2 flex-shrink-0" />
                            <span>{desc}</span>
                          </motion.p>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
                          Technologies Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {experience.technologies.map((tech, techIndex) => (
                            <motion.span
                              key={tech}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: techIndex * 0.1 }}
                              whileHover={{ scale: 1.05 }}
                              className="px-3 py-1 bg-gray-700 hover:bg-primary-500/20 text-gray-300 hover:text-primary-400 rounded-full text-sm transition-all duration-300"
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Summary */}
          <motion.div
            variants={itemVariants}
            className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-gray-800/50 to-gray-800/30 border border-gray-700"
          >
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold text-white">Experience Highlights</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-400">2+</div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary-400">10+</div>
                  <div className="text-sm text-gray-400">Projects Delivered</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-400">5+</div>
                  <div className="text-sm text-gray-400">Technologies Mastered</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Career Goals */}
          <motion.div
            variants={itemVariants}
            className="text-center space-y-4"
          >
            <h3 className="text-xl font-semibold text-white">Career Goals</h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              I'm passionate about building scalable applications and contributing to innovative projects. 
              My goal is to continue growing as a full-stack developer while mentoring others and staying 
              current with emerging technologies.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {['Team Leadership', 'Architecture Design', 'Performance Optimization', 'Mentoring'].map((goal) => (
                <span
                  key={goal}
                  className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-700"
                >
                  {goal}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Experience
