import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Instagram, Twitter, Youtube, Sparkles, Zap, Users } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered',
    description: 'Advanced algorithms create unique mood boards'
  },
  {
    icon: Zap,
    title: 'Instant Generation',
    description: 'Get your mood board in seconds, not hours'
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'Share and discover with creators worldwide'
  }
];

const stats = [
  { number: '-50K+', label: 'Mood Boards Created' },
  { number: '10K+', label: 'Active Users' },
  { number: '98%', label: 'Satisfaction Rate' },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 relative overflow-hidden">
      {/* Features section */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Why Creators <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Love Us</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Join thousands of creators who use our AI to bring their aesthetic visions to life.
            </p>
          </motion.div>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-gray-600 group-hover:border-purple-400/50 transition-all duration-300 mb-4"
                  >
                    <Icon size={24} className="text-purple-400" />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            {stats.map((stat, index) => (
              <div key={stat.label} className="group">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2"
                >
                  {stat.number}
                </motion.div>
                <p className="text-gray-400 font-medium group-hover:text-gray-300 transition-colors">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-transparent to-cyan-900/20"
          animate={{
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Create Your <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Aesthetic</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join the aesthetic revolution. Transform your vibes into stunning visuals with the power of AI.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-block"
            >
              <Button
                size="lg"
                className="px-12 py-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-xl font-semibold rounded-2xl shadow-lg hover:shadow-purple-500/25 transition-all duration-300 border-0"
                style={{
                  boxShadow: '0 0 40px rgba(168, 85, 247, 0.4)',
                }}
              >
                <Sparkles size={24} className="mr-2" />
                Start Creating Now
              </Button>
            </motion.div>

            <div className="flex justify-center items-center gap-4 mt-8">
              <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-400/30">
                ✨ Free to start
              </Badge>
              <Badge variant="secondary" className="bg-blue-500/20 text-blue-300 border-blue-400/30">
                🚀 No credit card needed
              </Badge>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer links */}
      <section className="py-12 border-t border-gray-700">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                MoodBoard AI
              </h3>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <span className="text-gray-400 text-sm">Follow us:</span>
              {[
                { id: 'instagram', icon: Instagram, href: 'https://www.instagram.com/caleb36811/', color: 'hover:text-pink-400' },
                { id: 'twitter', icon: Twitter, href: 'https://x.com/caleb36811/', color: 'hover:text-blue-400' },
                { id: 'youtube', icon: Youtube, href: '#', color: 'hover:text-red-400' },
              ].map(({ id, icon: Icon, href, color }) => (
                <motion.a
                  key={id}
                  href={href}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-gray-400 ${color} transition-colors duration-200`}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center text-gray-500 text-sm mt-8"
          >
            © 2025 MoodBoard AI. All rights reserved. Built with ❤️ by CalebMason.
          </motion.div>
        </div>
      </section>

      {/* Background effects */}
      <motion.div
        className="absolute top-1/4 left-0 w-72 h-72 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-0 w-64 h-64 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 blur-3xl"
        animate={{
          x: [0, -40, 0],
          y: [0, 25, 0],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
    </footer>
  );
}