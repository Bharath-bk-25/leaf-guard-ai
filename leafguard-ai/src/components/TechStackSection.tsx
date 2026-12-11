import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedBackground from "./AnimatedBackground";

const technologies = [
  { name: "Python", icon: "🐍", gradient: "from-blue-500 to-yellow-400", description: "Core programming language" },
  { name: "TensorFlow & Keras", icon: "🧠", gradient: "from-orange-500 to-orange-600", description: "Deep learning framework" },
  { name: "CNN (EfficientNet)", icon: "⚡", gradient: "from-primary to-lime", description: "State-of-the-art CNN" },
  { name: "SVM", icon: "📊", gradient: "from-purple-500 to-indigo-500", description: "Support Vector Machine" },
  { name: "Random Forest", icon: "🌲", gradient: "from-green-600 to-emerald-500", description: "Ensemble learning" },
  { name: "OpenCV", icon: "👁️", gradient: "from-blue-600 to-cyan-500", description: "Image processing" },
  { name: "NumPy", icon: "🔢", gradient: "from-sky-500 to-blue-600", description: "Numerical computing" },
  { name: "Matplotlib", icon: "📈", gradient: "from-accent to-sky", description: "Data visualization" },
  { name: "Flask", icon: "🌐", gradient: "from-gray-500 to-gray-700", description: "Backend API service" },
  { name: "HTML, CSS, JS", icon: "💻", gradient: "from-secondary to-orange-500", description: "Web technologies" },
  { name: "Google Colab", icon: "☁️", gradient: "from-yellow-500 to-amber-500", description: "Cloud training platform" }
];

const TechStackSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tech" className="py-28 relative overflow-hidden">
      <AnimatedBackground variant="section" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-accent to-primary" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <motion.span className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-secondary/25 to-yellow-400/15 text-foreground text-sm font-bold mb-5 border border-secondary/30">
            Built With
          </motion.span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            Technologies <span className="gradient-text-warm">Used</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div key={tech.name} initial={{ opacity: 0, scale: 0.8 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: index * 0.08 }} whileHover={{ y: -10, scale: 1.05 }} className="glass-card-strong p-6 text-center group cursor-pointer">
              <motion.div className={`w-18 h-18 mx-auto rounded-2xl bg-gradient-to-br ${tech.gradient} flex items-center justify-center mb-4 text-4xl shadow-xl`} whileHover={{ rotate: 5 }}>
                {tech.icon}
              </motion.div>
              <h3 className="font-display font-bold text-foreground mb-1">{tech.name}</h3>
              <p className="text-sm text-muted-foreground">{tech.description}</p>
              <motion.div className={`mt-4 h-1.5 rounded-full bg-gradient-to-r ${tech.gradient}`} initial={{ width: 0 }} whileInView={{ width: '100%' }} transition={{ duration: 0.6 }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;