import { motion } from 'framer-motion'
import { HiCode, HiLightBulb, HiHeart, HiAcademicCap } from 'react-icons/hi'

const About = () => {
  const values = [
    {
      icon: <HiCode className="w-8 h-8" />,
      title: 'Clean Code',
      description: 'Writing maintainable and scalable code following best practices',
    },
    {
      icon: <HiLightBulb className="w-8 h-8" />,
      title: 'Innovation',
      description: 'Always exploring new technologies and creative solutions',
    },
    {
      icon: <HiHeart className="w-8 h-8" />,
      title: 'Passion',
      description: 'Genuine love for creating exceptional digital experiences',
    },
    {
      icon: <HiAcademicCap className="w-8 h-8" />,
      title: 'Continuous Learning',
      description: 'Committed to staying updated with industry trends',
    },
  ]

  const techStack = [
    'React', 'Node.js', 'TypeScript', 'Python', 'MongoDB', 'PostgreSQL',
    'AWS', 'Docker', 'Git', 'Tailwind CSS', 'React Native', 'GraphQL'
  ]

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary-600 rounded-2xl transform rotate-6"></div>
              <img
                src="https://i.pravatar.cc/400?img=12"
                alt="Profile"
                className="relative rounded-2xl shadow-2xl w-full max-w-md mx-auto"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold">Full-Stack Developer & Problem Solver</h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              With over 5 years of experience in web and mobile development, I specialize in
              creating robust, scalable applications that deliver exceptional user experiences.
              I'm passionate about clean code, modern technologies, and continuous learning.
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              When I'm not coding, you'll find me exploring new frameworks, contributing to
              open-source projects, or sharing knowledge with the developer community.
            </p>
            <div className="pt-4">
              <h4 className="text-xl font-semibold mb-4">Tech Stack</h4>
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-primary-600 dark:text-primary-400 mb-4">
                {value.icon}
              </div>
              <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
              <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About




