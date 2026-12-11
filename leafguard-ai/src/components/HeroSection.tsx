import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Upload, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import leafFloating from "@/assets/leaf-floating.png";
import AnimatedBackground from "./AnimatedBackground";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background with Blobs */}
      <AnimatedBackground variant="hero" />
      
      {/* Floating Leaves with Enhanced Animation */}
      <motion.img
        src={leafFloating}
        alt=""
        className="absolute top-20 left-10 w-36 h-36 opacity-50 blur-[0.5px] drop-shadow-2xl"
        animate={{ 
          y: [0, -30, 0],
          rotate: [0, 8, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{ 
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.img
        src={leafFloating}
        alt=""
        className="absolute bottom-24 right-12 w-52 h-52 opacity-40 blur-[0.5px] drop-shadow-2xl"
        animate={{ 
          y: [0, 25, 0],
          rotate: [0, -10, 0],
          scale: [1, 0.95, 1]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5
        }}
      />
      <motion.img
        src={leafFloating}
        alt=""
        className="absolute top-1/3 right-1/4 w-28 h-28 opacity-35 blur-[1px]"
        animate={{ 
          y: [0, -20, 0],
          x: [0, 15, 0]
        }}
        transition={{ 
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
        }}
      />
      <motion.img
        src={leafFloating}
        alt=""
        className="absolute bottom-1/3 left-1/5 w-20 h-20 opacity-30 blur-[1px]"
        animate={{ 
          y: [0, 18, 0],
          rotate: [0, -6, 0]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 mt-8 mb-8 animate-glow-pulse"
        >
          <Sparkles className="w-4 h-4 text-secondary animate-pulse" />
          <span className="text-primary-foreground/95 text-sm font-semibold">
            Deep Learning Disease Detection
          </span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight"
        >
          Coconut Leaf{" "}
          <span className="relative inline-block">
            <span className="relative z-10 bg-gradient-to-r from-secondary via-yellow-300 to-secondary bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
              Yellowing
            </span>
            <motion.span
              className="absolute inset-0 bg-secondary/30 blur-2xl rounded-full"
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </span>
          <br />
          <span className="text-primary-foreground/95">& Whitefly Detection</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-primary-foreground/85 mb-4 font-display font-medium"
        >
          With Precautions Using Deep Learning
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg md:text-xl text-primary-foreground/75 mb-12 max-w-3xl mx-auto font-medium"
        >
          Early Detection for Healthy Coconut Farming — Protect your harvest with 
          instant disease detection and treatment recommendations.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-5 justify-center"
        >
          <Button
            size="lg"
            className="group btn-glow gradient-bg-accent text-primary-foreground font-bold px-10 py-7 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:scale-105"
            onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Upload className="w-5 h-5 mr-2" />
            Upload Leaf Image
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            className="bg-white/15 backdrop-blur-md border-2 border-white/40 text-primary-foreground font-bold px-10 py-7 text-lg rounded-2xl hover:bg-white/25 hover:border-white/60 transition-all duration-300 hover:-translate-y-1"
            onClick={() => document.getElementById('performance')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <BarChart3 className="w-5 h-5 mr-2" />
            View Results
          </Button>
        </motion.div>
        
        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-5 max-w-4xl mx-auto"
        >
          {[
            { label: "Detection Accuracy", value: "97.5%", color: "from-primary to-lime" },
            { label: "Disease Classes", value: "3", color: "from-secondary to-yellow-400" },
            { label: "Processing Time", value: "<2s", color: "from-accent to-sky" },
            { label: "Images Analyzed", value: "10K+", color: "from-lime to-primary" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.3 + index * 0.1 }}
              className="glass-card p-5 text-center hover-lift group"
            >
              <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                {stat.value}
              </div>
              <div className="text-sm text-primary-foreground/75 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-7 h-12 rounded-full border-2 border-primary-foreground/50 flex items-start justify-center p-2 backdrop-blur-sm"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-3.5 rounded-full bg-gradient-to-b from-secondary to-primary-foreground/70"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;