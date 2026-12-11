import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, Bug, Leaf, TrendingDown, Sprout } from "lucide-react";
import AnimatedBackground from "./AnimatedBackground";

const aboutCards = [
  {
    icon: Leaf,
    title: "Coconut Leaf Disease Impact",
    description: "Coconut palms are vital to tropical agriculture, but various leaf diseases threaten yield and plant health across millions of hectares worldwide.",
    gradient: "from-primary to-lime",
    bgGradient: "from-primary/20 via-lime/10 to-transparent"
  },
  {
    icon: AlertTriangle,
    title: "Yellowing Disease Symptoms",
    description: "Leaf yellowing causes premature nut fall, reduced copra production, and eventually palm death. Early detection is critical for effective intervention.",
    gradient: "from-secondary to-yellow-400",
    bgGradient: "from-secondary/25 via-yellow-400/10 to-transparent"
  },
  {
    icon: Bug,
    title: "Whitefly Pest Damage",
    description: "Whitefly infestations weaken coconut palms by sucking sap from leaves, causing sooty mold growth and significant reduction in photosynthesis.",
    gradient: "from-destructive to-red-400",
    bgGradient: "from-destructive/20 via-red-400/10 to-transparent"
  },
  {
    icon: Sprout,
    title: "Early Detection Benefits",
    description: "Rapid and accurate disease detection across large plantations enables farmers to take timely action and protect their valuable crops.",
    gradient: "from-accent to-sky",
    bgGradient: "from-accent/20 via-sky/10 to-transparent"
  },
  {
    icon: TrendingDown,
    title: "Protecting Farmer Livelihoods",
    description: "Early disease detection helps farmers reduce crop losses by up to 40% and ensures sustainable coconut production for future generations.",
    gradient: "from-lime to-primary",
    bgGradient: "from-lime/20 via-primary/10 to-transparent"
  }
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground variant="light" />
      
      {/* Colorful Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
      
      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-primary/20 via-secondary/10 to-accent/20 text-primary text-sm font-bold mb-5 border border-primary/20"
            initial={{ scale: 0.9 }}
            animate={isInView ? { scale: 1 } : {}}
          >
            Understanding the Problem
          </motion.span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            About the{" "}
            <span className="gradient-text-vibrant">Project</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Addressing critical challenges in coconut agriculture through advanced deep learning technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {aboutCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-card-strong p-8 hover-lift group cursor-pointer relative overflow-hidden ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              {/* Gradient Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <motion.div 
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                  whileHover={{ rotate: 6 }}
                >
                  <card.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {card.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
                
                <motion.div 
                  className={`mt-6 h-1.5 rounded-full bg-gradient-to-r ${card.gradient}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;