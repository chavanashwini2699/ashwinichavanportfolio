import { motion } from 'framer-motion'
import { 
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaAws, FaDocker,
  FaWordpress, FaServer
} from 'react-icons/fa'
import { 
  SiTypescript, SiJavascript, SiTailwindcss, SiFramer, SiExpress, SiJsonwebtokens,
  SiSocketdotio, SiMongodb, SiMysql, SiRedis, SiPostman, SiCpanel
} from 'react-icons/si'
import { skills } from '../utils/constants'
import { containerVariants, itemVariants, categoryVariants } from '../utils/animations'

const Skills = () => {

  // Icon mapping
  const iconMap: { [key: string]: any } = {
    FaReact,
    SiTypescript,
    SiJavascript,
    FaHtml5,
    FaCss3Alt,
    SiTailwindcss,
    SiFramer,
    FaNodeJs,
    SiExpress,
    FaServer,
    SiJsonwebtokens,
    SiSocketdotio,
    SiMongodb,
    SiMysql,
    SiRedis,
    FaGitAlt,
    FaAws,
    FaDocker,
    SiPostman,
    SiCpanel,
    FaWordpress
  }

  const categories = [
    {
      title: 'Frontend',
      description: 'Modern UI/UX development',
      color: 'from-blue-500 to-cyan-500',
      skills: skills.filter(skill => skill.category === 'frontend')
    },
    {
      title: 'Backend',
      description: 'Server-side development',
      color: 'from-green-500 to-emerald-500',
      skills: skills.filter(skill => skill.category === 'backend')
    },
    {
      title: 'Database',
      description: 'Data management & storage',
      color: 'from-purple-500 to-pink-500',
      skills: skills.filter(skill => skill.category === 'database')
    },
    {
      title: 'Tools & Platforms',
      description: 'Development & deployment tools',
      color: 'from-orange-500 to-red-500',
      skills: skills.filter(skill => skill.category === 'tools')
    }
  ]

  const SkillCard = ({ skill }: { skill: any }) => {
    const IconComponent = iconMap[skill.icon]
    
    return (
      <motion.div
        variants={itemVariants}
        whileHover={{ 
          scale: 1.05,
          y: -5,
        }}
        className="group relative p-6 rounded-xl bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-primary-500/50 transition-all duration-300"
      >
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-lg bg-gray-700 group-hover:bg-primary-500/20 transition-colors">
            {IconComponent && <IconComponent className="w-6 h-6 text-primary-400" />}
          </div>
          <div className="flex-1">
            <h4 className="text-white font-semibold">{skill.name}</h4>
            <div className="mt-2">
              <div className="flex justify-between text-sm text-gray-400 mb-1">
                <span>Proficiency</span>
                <span>{skill.proficiency}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.proficiency}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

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
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
          </motion.div>

          {/* Skills Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={categoryVariants}
                className="space-y-6"
              >
                {/* Category Header */}
                <div className="text-center space-y-2">
                  <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center`}>
                    <span className="text-white font-bold text-xl">
                      {category.title.charAt(0)}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                  <p className="text-gray-400">{category.description}</p>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: categoryIndex * 0.2 + skillIndex * 0.1,
                        duration: 0.5 
                      }}
                    >
                      <SkillCard skill={skill} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Skills Summary */}
          <motion.div
            variants={itemVariants}
            className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-gray-800/50 to-gray-800/30 border border-gray-700"
          >
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold text-white">Technical Expertise</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-400">MERN</div>
                  <div className="text-sm text-gray-400">Full Stack</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary-400">REST</div>
                  <div className="text-sm text-gray-400">API Design</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-400">Git</div>
                  <div className="text-sm text-gray-400">Version Control</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-400">AWS</div>
                  <div className="text-sm text-gray-400">Cloud Platform</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Learning Section */}
          <motion.div
            variants={itemVariants}
            className="text-center space-y-4"
          >
            <h3 className="text-xl font-semibold text-white">Always Learning</h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              I'm constantly exploring new technologies and frameworks to stay current with industry trends and deliver the best solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {['Next.js', 'GraphQL', 'Docker', 'Kubernetes', 'Microservices'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Skills
