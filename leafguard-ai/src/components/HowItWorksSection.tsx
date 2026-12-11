import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Upload, Cpu, Brain, ClipboardCheck, Shield, ArrowRight } from "lucide-react";
import AnimatedBackground from "./AnimatedBackground";

const steps = [
  {
    icon: Upload,
    number: "01",
    title: "Upload Image",
    description: "Capture and upload a clear photo of the coconut leaf you want to analyze",
    gradient: "from-primary to-lime"
  },
  {
    icon: Cpu,
    number: "02", 
    title: "Preprocessing",
    description: "Advanced image preprocessing including resizing, normalization, and augmentation",
    gradient: "from-accent to-sky"
  },
  {
    icon: Brain,
    number: "03",
    title: "CNN Analysis",
    description: "EfficientNet deep learning model analyzes leaf patterns and extracts features",
    gradient: "from-secondary to-yellow-400"
  },
  {
    icon: ClipboardCheck,
    number: "04",
    title: "Classification",
    description: "System classifies the leaf as healthy, yellowing disease, or whitefly infestation",
    gradient: "from-lime to-primary"
  },
  {
    icon: Shield,
    number: "05",
    title: "Precautions",
    description: "Receive detailed treatment recommendations and preventive measures",
    gradient: "from-sky to-accent"
  }
];

const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="py-28 bg-background relative overflow-hidden">
      <AnimatedBackground variant="light" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-accent/20 to-sky/20 text-accent text-sm font-bold mb-5 border border-accent/25">
            Simple & Effective
          </motion.span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            How the <span className="bg-gradient-to-r from-accent via-primary to-lime bg-clip-text text-transparent">System Works</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Our detection pipeline analyzes coconut leaves in just seconds
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          <div className="absolute top-1/2 left-0 right-0 h-2 bg-gradient-to-r from-primary via-secondary to-accent rounded-full transform -translate-y-1/2 shadow-lg" />
          
          <div className="grid grid-cols-5 gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                <div className={`glass-card-strong p-6 text-center hover-lift ${index % 2 === 0 ? 'mb-24' : 'mt-24'}`}>
                  <motion.div 
                    className={`w-18 h-18 mx-auto rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center mb-4 shadow-xl`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <step.icon className="w-9 h-9 text-white" />
                  </motion.div>
                  
                  <span className={`text-xs font-bold bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent tracking-widest`}>
                    STEP {step.number}
                  </span>
                  
                  <h3 className="font-display text-lg font-bold text-foreground mt-2 mb-2">
                    {step.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                
                <div className={`absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-card border-4 shadow-xl z-10 ${index % 2 === 0 ? 'bottom-[5.5rem]' : 'top-[5.5rem]'}`} style={{ borderColor: 'hsl(var(--primary))' }}>
                  <div className={`absolute inset-1 rounded-full bg-gradient-to-br ${step.gradient}`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="flex flex-col items-center">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-xl shrink-0`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                {index < steps.length - 1 && (
                  <div className="w-1 h-16 bg-gradient-to-b from-primary via-secondary to-accent mt-2 rounded-full" />
                )}
              </div>
              
              <div className="glass-card-strong p-5 flex-1">
                <span className={`text-xs font-bold bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent tracking-widest`}>
                  STEP {step.number}
                </span>
                <h3 className="font-display text-lg font-bold text-foreground mt-1 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-5 text-lg">Ready to analyze your coconut leaves?</p>
          <button 
            onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-glow inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary via-accent to-sky text-white rounded-2xl font-bold text-lg hover:shadow-2xl transition-all hover:-translate-y-1"
          >
            Try It Now
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;