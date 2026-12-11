import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Leaf, AlertTriangle, Bug, CheckCircle } from "lucide-react";
import AnimatedBackground from "./AnimatedBackground";

const diseaseCards = [
  {
    icon: Leaf,
    title: "Healthy Leaf",
    color: "healthy",
    gradient: "from-healthy to-lime",
    bgGradient: "from-healthy/25 via-lime/15 to-transparent",
    borderColor: "border-healthy/40",
    symptoms: [
      "Uniform green coloration",
      "Firm leaf structure",
      "No visible spots or discoloration",
      "Active photosynthesis"
    ],
    causes: "Proper nutrition, adequate water supply, and good agricultural practices maintain leaf health.",
    effects: "Healthy leaves maximize photosynthesis, ensuring optimal coconut yield and palm longevity.",
    prevention: [
      "Regular soil testing and fertilization",
      "Adequate irrigation management",
      "Proper spacing between palms"
    ],
    treatment: "Maintain current practices. Apply preventive measures to protect against potential threats."
  },
  {
    icon: AlertTriangle,
    title: "Yellowing Disease",
    color: "yellowing",
    gradient: "from-yellowing to-yellow-400",
    bgGradient: "from-yellowing/25 via-yellow-400/15 to-transparent",
    borderColor: "border-yellowing/40",
    symptoms: [
      "Progressive yellowing from older leaves",
      "Necrosis at leaf tips",
      "Premature nut fall",
      "Reduced inflorescence production"
    ],
    causes: "Caused by phytoplasma transmitted by leafhopper insects. Stress conditions accelerate progression.",
    effects: "Can reduce coconut yield by 50-80%. Severely affected palms may die within 1-3 years.",
    prevention: [
      "Control leafhopper populations",
      "Remove infected palms promptly",
      "Use disease-resistant varieties"
    ],
    treatment: "Trunk injection with oxytetracycline, balanced fertilization, and vector control programs."
  },
  {
    icon: Bug,
    title: "Whitefly Infestation",
    color: "whitefly",
    gradient: "from-whitefly to-red-400",
    bgGradient: "from-whitefly/25 via-red-400/15 to-transparent",
    borderColor: "border-whitefly/40",
    symptoms: [
      "White powdery coating on undersides",
      "Sooty mold on leaf surface",
      "Leaf yellowing and curling",
      "Honeydew secretion"
    ],
    causes: "Spiraling whitefly (Aleurodicus dispersus) infestation, often worse in humid conditions.",
    effects: "Reduces photosynthetic capacity by 30-60%, weakens palms, and invites secondary infections.",
    prevention: [
      "Regular monitoring with yellow sticky traps",
      "Maintain biological control agents",
      "Avoid excessive nitrogen fertilization"
    ],
    treatment: "Neem oil sprays, introduction of Encarsia parasitoids, and systemic insecticides for severe cases."
  }
];

const DiseaseInfoSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="diseases" className="py-28 bg-background relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground variant="light" />
      
      {/* Colorful Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-healthy via-yellowing to-whitefly" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 text-primary text-sm font-bold mb-5 border border-primary/25"
          >
            Disease Reference
          </motion.span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            Disease{" "}
            <span className="gradient-text">Information</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Comprehensive guide to coconut leaf conditions detected by our deep learning system
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {diseaseCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`glass-card-strong overflow-hidden hover-lift group border-2 ${card.borderColor}`}
            >
              {/* Header */}
              <div className={`p-7 bg-gradient-to-br ${card.bgGradient}`}>
                <div className="flex items-center gap-4">
                  <motion.div 
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 5 }}
                  >
                    <card.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      {card.title}
                    </h3>
                    <span className={`text-sm font-semibold ${
                      card.color === 'healthy' ? 'text-healthy' : 
                      card.color === 'yellowing' ? 'text-yellowing' : 'text-whitefly'
                    }`}>
                      {card.color === 'healthy' ? 'No Action Required' : 'Requires Attention'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-7 space-y-6">
                {/* Symptoms */}
                <div>
                  <h4 className="font-display font-bold text-foreground text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.gradient}`} />
                    Symptoms
                  </h4>
                  <ul className="space-y-2">
                    {card.symptoms.map((symptom, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${
                          card.color === 'healthy' ? 'text-healthy' : 
                          card.color === 'yellowing' ? 'text-yellowing' : 'text-whitefly'
                        }`} />
                        {symptom}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Causes */}
                <div>
                  <h4 className="font-display font-bold text-foreground text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.gradient}`} />
                    Causes
                  </h4>
                  <p className="text-sm text-muted-foreground">{card.causes}</p>
                </div>

                {/* Effects */}
                <div>
                  <h4 className="font-display font-bold text-foreground text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.gradient}`} />
                    Effects on Yield
                  </h4>
                  <p className="text-sm text-muted-foreground">{card.effects}</p>
                </div>

                {/* Prevention */}
                <div>
                  <h4 className="font-display font-bold text-foreground text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.gradient}`} />
                    Preventive Measures
                  </h4>
                  <ul className="space-y-1">
                    {card.prevention.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className={`w-1.5 h-1.5 rounded-full mt-2 ${
                          card.color === 'healthy' ? 'bg-healthy' : 
                          card.color === 'yellowing' ? 'bg-yellowing' : 'bg-whitefly'
                        }`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Treatment */}
                <div className={`p-5 rounded-2xl bg-gradient-to-br ${card.bgGradient} border ${card.borderColor}`}>
                  <h4 className="font-display font-bold text-foreground text-sm uppercase tracking-wider mb-2">
                    Treatment
                  </h4>
                  <p className="text-sm text-foreground/85">{card.treatment}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiseaseInfoSection;