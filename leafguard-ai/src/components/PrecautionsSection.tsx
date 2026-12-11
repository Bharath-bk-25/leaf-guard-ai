import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Droplets, Leaf, FlaskConical, Waves, Search, Recycle } from "lucide-react";
import AnimatedBackground from "./AnimatedBackground";

const precautions = [
  {
    icon: Leaf,
    title: "Neem Oil Spraying",
    description: "Apply 5ml neem oil per liter of water every 2 weeks to control pests naturally",
    gradient: "from-primary to-lime",
    bgGradient: "from-primary/20 to-lime/10"
  },
  {
    icon: FlaskConical,
    title: "Fertilizer Management",
    description: "Use balanced NPK (14:14:14) with micronutrients for optimal palm nutrition",
    gradient: "from-secondary to-yellow-400",
    bgGradient: "from-secondary/20 to-yellow-400/10"
  },
  {
    icon: Search,
    title: "Soil Testing",
    description: "Conduct soil analysis every 6 months to monitor nutrient levels and pH",
    gradient: "from-accent to-sky",
    bgGradient: "from-accent/20 to-sky/10"
  },
  {
    icon: Waves,
    title: "Water Drainage Control",
    description: "Ensure proper drainage to prevent root rot and fungal diseases",
    gradient: "from-sky to-accent",
    bgGradient: "from-sky/20 to-accent/10"
  },
  {
    icon: Droplets,
    title: "Pest Monitoring",
    description: "Install yellow sticky traps and conduct weekly visual inspections",
    gradient: "from-lime to-primary",
    bgGradient: "from-lime/20 to-primary/10"
  },
  {
    icon: Recycle,
    title: "Eco-Friendly Practices",
    description: "Use organic methods and biological control agents when possible",
    gradient: "from-primary to-accent",
    bgGradient: "from-primary/20 to-accent/10"
  }
];

const PrecautionsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="precautions" className="py-28 relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground variant="section" />
      
      {/* Colorful Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-primary to-secondary" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 text-accent text-sm font-bold mb-5 border border-accent/25"
          >
            Farmer Guidelines
          </motion.span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            Precautions &{" "}
            <span className="bg-gradient-to-r from-accent via-primary to-lime bg-clip-text text-transparent">Best Practices</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Essential guidelines for maintaining healthy coconut plantations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {precautions.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card-strong p-7 hover-lift group cursor-pointer relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="flex items-start gap-4">
                  <motion.div 
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                    whileHover={{ rotate: 6 }}
                  >
                    <item.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  
                  <div>
                    <h3 className="font-display font-bold text-lg text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
                
                <motion.div
                  className={`mt-5 h-1.5 rounded-full bg-gradient-to-r ${item.gradient}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Infographic Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 glass-card-strong p-10 md:p-12"
        >
          <div className="text-center mb-10">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
              Integrated Pest Management Schedule
            </h3>
            <p className="text-muted-foreground text-lg">Recommended timeline for coconut palm care</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { period: "Weekly", tasks: ["Visual inspection", "Trap monitoring", "Water check"], gradient: "from-primary to-lime" },
              { period: "Monthly", tasks: ["Neem oil spray", "Weed control", "Drainage check"], gradient: "from-secondary to-yellow-400" },
              { period: "Quarterly", tasks: ["Fertilizer application", "Pest assessment", "Pruning"], gradient: "from-accent to-sky" },
              { period: "Annually", tasks: ["Soil testing", "Health audit", "Disease mapping"], gradient: "from-lime to-primary" }
            ].map((schedule, index) => (
              <motion.div 
                key={schedule.period} 
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              >
                <motion.div 
                  className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${schedule.gradient} flex items-center justify-center mb-5 shadow-xl group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 5 }}
                >
                  <span className="text-white font-bold text-2xl">{index + 1}</span>
                </motion.div>
                <h4 className="font-display font-bold text-foreground text-lg mb-3">{schedule.period}</h4>
                <ul className="space-y-2">
                  {schedule.tasks.map((task, i) => (
                    <li key={i} className="text-sm text-muted-foreground">{task}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PrecautionsSection;