import { motion } from "framer-motion";

interface AnimatedBackgroundProps {
  variant?: 'hero' | 'section' | 'light';
}

const AnimatedBackground = ({ variant = 'section' }: AnimatedBackgroundProps) => {
  if (variant === 'hero') {
    return (
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-sky animate-gradient opacity-90" />
        
        {/* Colorful Animated Blobs */}
        <motion.div
          className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-br from-lime to-primary opacity-40 blur-3xl animate-blob"
        />
        <motion.div
          className="absolute top-1/3 -right-32 w-80 h-80 rounded-full bg-gradient-to-br from-secondary to-yellow-300 opacity-50 blur-3xl animate-blob-delayed"
        />
        <motion.div
          className="absolute -bottom-40 left-1/3 w-96 h-96 rounded-full bg-gradient-to-br from-accent to-sky opacity-40 blur-3xl animate-blob-slow"
        />
        <motion.div
          className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full bg-gradient-to-br from-primary to-teal-400 opacity-30 blur-3xl animate-blob"
          style={{ animationDelay: '-6s' }}
        />
        
        {/* Overlay Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
      </div>
    );
  }

  if (variant === 'light') {
    return (
      <div className="absolute inset-0 overflow-hidden">
        {/* Soft Gradient Blobs */}
        <motion.div
          className="absolute -top-32 -left-32 w-72 h-72 rounded-full bg-gradient-to-br from-primary/15 to-lime/10 blur-3xl animate-blob"
        />
        <motion.div
          className="absolute top-1/2 -right-24 w-64 h-64 rounded-full bg-gradient-to-br from-secondary/20 to-yellow-300/10 blur-3xl animate-blob-delayed"
        />
        <motion.div
          className="absolute -bottom-32 left-1/4 w-80 h-80 rounded-full bg-gradient-to-br from-accent/15 to-sky/10 blur-3xl animate-blob-slow"
        />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Section Gradient Blobs */}
      <motion.div
        className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-gradient-to-br from-primary/10 to-lime/5 blur-3xl animate-blob"
      />
      <motion.div
        className="absolute top-1/3 -right-32 w-72 h-72 rounded-full bg-gradient-to-br from-secondary/15 to-yellow-300/5 blur-3xl animate-blob-delayed"
      />
      <motion.div
        className="absolute -bottom-40 left-1/3 w-96 h-96 rounded-full bg-gradient-to-br from-accent/10 to-sky/5 blur-3xl animate-blob-slow"
      />
    </div>
  );
};

export default AnimatedBackground;