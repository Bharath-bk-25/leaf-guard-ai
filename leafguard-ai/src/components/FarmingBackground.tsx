import { motion } from "framer-motion";

const FarmingBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Base farming gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky/10 via-background to-primary/5" />
      
      {/* Ground/field gradient at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-primary/15 via-lime/10 to-transparent" />
      
      {/* Coconut Trees Silhouettes - Left Side */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.12 }}
        transition={{ duration: 1.5 }}
        className="absolute left-0 bottom-0 w-80 h-[600px]"
        style={{
          background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 400'%3E%3Cpath d='M100 400 L100 180 Q85 160 60 140 Q40 125 25 100 Q50 120 70 135 Q90 150 100 165 Q110 150 130 135 Q150 120 175 100 Q160 125 140 140 Q115 160 100 180 M70 135 Q50 130 30 140 Q55 125 70 135 M130 135 Q150 130 170 140 Q145 125 130 135 M85 155 Q65 155 45 165 Q70 150 85 155 M115 155 Q135 155 155 165 Q130 150 115 155' fill='%23166534' /%3E%3C/svg%3E") no-repeat bottom left`,
          backgroundSize: 'contain'
        }}
      />
      
      {/* Coconut Trees Silhouettes - Right Side */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        className="absolute right-0 bottom-0 w-72 h-[550px]"
        style={{
          background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 400'%3E%3Cpath d='M100 400 L100 180 Q85 160 60 140 Q40 125 25 100 Q50 120 70 135 Q90 150 100 165 Q110 150 130 135 Q150 120 175 100 Q160 125 140 140 Q115 160 100 180 M70 135 Q50 130 30 140 Q55 125 70 135 M130 135 Q150 130 170 140 Q145 125 130 135 M85 155 Q65 155 45 165 Q70 150 85 155 M115 155 Q135 155 155 165 Q130 150 115 155' fill='%23166534' /%3E%3C/svg%3E") no-repeat bottom right`,
          backgroundSize: 'contain',
          transform: 'scaleX(-1)'
        }}
      />
      
      {/* Floating Coconut Leaves - Multiple */}
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 3, 0],
          x: [0, 5, 0]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-20 left-[10%] w-32 h-32 opacity-15"
        style={{
          background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 60'%3E%3Cpath d='M5 30 Q25 10 50 5 Q75 10 95 30 Q75 25 50 28 Q25 25 5 30 M50 5 L50 55 M30 18 L50 35 M70 18 L50 35 M20 25 L50 42 M80 25 L50 42' fill='none' stroke='%2322c55e' stroke-width='2' /%3E%3C/svg%3E") no-repeat center`,
          backgroundSize: 'contain'
        }}
      />
      
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, -5, 0],
          x: [0, -8, 0]
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute top-40 right-[15%] w-28 h-28 opacity-12"
        style={{
          background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 60'%3E%3Cpath d='M5 30 Q25 10 50 5 Q75 10 95 30 Q75 25 50 28 Q25 25 5 30 M50 5 L50 55 M30 18 L50 35 M70 18 L50 35' fill='none' stroke='%2316a34a' stroke-width='2' /%3E%3C/svg%3E") no-repeat center`,
          backgroundSize: 'contain',
          transform: 'rotate(-15deg)'
        }}
      />
      
      <motion.div
        animate={{ 
          y: [0, -12, 0],
          rotate: [0, 4, 0]
        }}
        transition={{ 
          duration: 7, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute top-[60%] left-[5%] w-24 h-24 opacity-10"
        style={{
          background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 60'%3E%3Cpath d='M5 30 Q25 10 50 5 Q75 10 95 30 Q75 25 50 28 Q25 25 5 30 M50 5 L50 55' fill='none' stroke='%2322c55e' stroke-width='2' /%3E%3C/svg%3E") no-repeat center`,
          backgroundSize: 'contain',
          transform: 'rotate(20deg)'
        }}
      />
      
      <motion.div
        animate={{ 
          y: [0, -18, 0],
          rotate: [0, -3, 0]
        }}
        transition={{ 
          duration: 9, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 3
        }}
        className="absolute top-[45%] right-[8%] w-20 h-20 opacity-8"
        style={{
          background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 60'%3E%3Cpath d='M5 30 Q25 10 50 5 Q75 10 95 30 Q75 25 50 28 Q25 25 5 30 M50 5 L50 55' fill='none' stroke='%2316a34a' stroke-width='2' /%3E%3C/svg%3E") no-repeat center`,
          backgroundSize: 'contain',
          transform: 'rotate(-25deg)'
        }}
      />
      
      {/* Small Coconut Icons scattered */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] left-[20%] w-8 h-8 rounded-full opacity-15"
        style={{ background: 'linear-gradient(135deg, hsl(30 60% 35%), hsl(30 50% 25%))' }}
      />
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[55%] right-[25%] w-6 h-6 rounded-full opacity-12"
        style={{ background: 'linear-gradient(135deg, hsl(30 55% 40%), hsl(30 45% 28%))' }}
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[75%] left-[30%] w-7 h-7 rounded-full opacity-10"
        style={{ background: 'linear-gradient(135deg, hsl(30 60% 35%), hsl(30 50% 25%))' }}
      />
      
      {/* Farming field lines at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 80px, hsl(145 80% 30%) 80px, hsl(145 80% 30%) 82px)`,
        }} />
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 20px, hsl(145 80% 30% / 0.3) 20px, hsl(145 80% 30% / 0.3) 21px)`,
        }} />
      </div>
      
      {/* Subtle sun glow in corner */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-gradient-radial from-secondary/10 via-secondary/5 to-transparent blur-3xl" />
    </div>
  );
};

export default FarmingBackground;