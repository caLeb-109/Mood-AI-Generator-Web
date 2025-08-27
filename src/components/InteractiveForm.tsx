import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Sparkles, Music, Heart, Palette } from 'lucide-react';

const vibePresets = [
  { id: 'chill', label: 'Chill', icon: Heart, color: 'from-blue-400 to-purple-400' },
  { id: 'energetic', label: 'Energetic', icon: Sparkles, color: 'from-orange-400 to-red-400' },
  { id: 'aesthetic', label: '90s Anime', icon: Palette, color: 'from-pink-400 to-cyan-400' },
  { id: 'music', label: 'Lo-Fi', icon: Music, color: 'from-green-400 to-teal-400' },
];

export function InteractiveForm() {
  const [keywords, setKeywords] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-12 gap-4 h-full">
          {Array.from({ length: 144 }).map((_, i) => (
            <motion.div
              key={i}
              className="w-full h-8 bg-gradient-to-r from-purple-500 to-cyan-500 rounded"
              animate={{ opacity: [0, 0.3, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.1,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Describe Your <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Energy</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Enter keywords, emotions, or music genres. Watch as your words transform into visual magic.
          </p>
        </motion.div>

        {/* Preset chips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {vibePresets.map((preset) => {
            const Icon = preset.icon;
            return (
              <motion.button
                key={preset.id}
                onClick={() => {
                  setSelectedPreset(preset.id);
                  setKeywords(preset.label.toLowerCase());
                }}
                className={`relative px-6 py-3 rounded-full border-2 transition-all duration-300 ${
                  selectedPreset === preset.id
                    ? 'border-white/50 bg-white/10'
                    : 'border-gray-600 hover:border-gray-400'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex items-center gap-2 text-white">
                  <Icon size={18} />
                  <span className="font-medium">{preset.label}</span>
                </div>
                {selectedPreset === preset.id && (
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${preset.color} opacity-20 rounded-full`}
                    layoutId="selectedPreset"
                    transition={{ type: "spring", duration: 0.6 }}
                  />
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Input form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative group">
            <Input
              type="text"
              placeholder="Type your vibe... (e.g., dreamy, neon nights, cozy coffee shop)"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              className="w-full h-16 px-6 text-lg bg-gray-800/50 border-2 border-gray-600 text-white placeholder-gray-400 rounded-2xl backdrop-blur-sm focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-300"
            />
            
            {/* Animated border */}
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300"
              style={{ padding: '2px', zIndex: -1 }}
            >
              <div className="w-full h-full bg-gray-800 rounded-2xl" />
            </motion.div>
          </div>

          <motion.div
            className="flex justify-center mt-6"
            whileHover={{ scale: 1.02 }}
          >
            <Button
              onClick={handleGenerate}
              disabled={!keywords.trim() || isGenerating}
              className="px-12 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-purple-500/25 transition-all duration-300 border-0 disabled:opacity-50"
              style={{
                boxShadow: '0 0 30px rgba(168, 85, 247, 0.4)',
              }}
            >
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div
                    key="generating"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles size={20} />
                    </motion.div>
                    Generating Magic...
                  </motion.div>
                ) : (
                  <motion.span
                    key="generate"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Sparkles size={20} />
                    Generate Mood Board
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>
        </motion.div>

        {/* Live feedback animation */}
        <AnimatePresence>
          {keywords && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="mt-12 text-center"
            >
              <div className="grid grid-cols-3 md:grid-cols-5 gap-4 max-w-md mx-auto">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="aspect-square rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-gray-600"
                    animate={{
                      backgroundColor: [
                        'rgba(168, 85, 247, 0.1)',
                        'rgba(6, 182, 212, 0.1)',
                        'rgba(236, 72, 153, 0.1)',
                        'rgba(168, 85, 247, 0.1)'
                      ]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
              <p className="text-gray-400 mt-4">
                Preview updating as you type...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}