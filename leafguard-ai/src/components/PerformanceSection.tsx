import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, RadialBarChart, RadialBar, Legend } from 'recharts';

const accuracyData = [
  { name: 'EfficientNet', accuracy: 97.5, recall: 96.8, f1: 97.1 },
  { name: 'ResNet50', accuracy: 94.2, recall: 93.5, f1: 93.8 },
  { name: 'VGG16', accuracy: 91.8, recall: 90.2, f1: 90.9 },
  { name: 'MobileNet', accuracy: 92.5, recall: 91.8, f1: 92.1 },
];

const rocData = [
  { fpr: 0, tpr: 0 },
  { fpr: 0.02, tpr: 0.85 },
  { fpr: 0.05, tpr: 0.92 },
  { fpr: 0.08, tpr: 0.95 },
  { fpr: 0.12, tpr: 0.97 },
  { fpr: 0.18, tpr: 0.98 },
  { fpr: 0.25, tpr: 0.985 },
  { fpr: 0.4, tpr: 0.99 },
  { fpr: 0.6, tpr: 0.995 },
  { fpr: 0.8, tpr: 0.998 },
  { fpr: 1, tpr: 1 },
];

const classAccuracy = [
  { name: 'Healthy', value: 98.5, fill: 'hsl(var(--healthy))' },
  { name: 'Yellowing', value: 96.2, fill: 'hsl(var(--yellowing))' },
  { name: 'Whitefly', value: 97.8, fill: 'hsl(var(--whitefly))' },
];

const trainingHistory = [
  { epoch: 1, train: 65, val: 62 },
  { epoch: 5, train: 78, val: 75 },
  { epoch: 10, train: 85, val: 83 },
  { epoch: 15, train: 90, val: 88 },
  { epoch: 20, train: 93, val: 91 },
  { epoch: 25, train: 95, val: 94 },
  { epoch: 30, train: 97, val: 96 },
  { epoch: 35, train: 97.5, val: 97 },
];

const PerformanceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="performance" className="py-24 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '30px 30px'
        }} />
      </div>

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            IEEE Quality Metrics
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Model <span className="gradient-text">Performance</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive evaluation metrics demonstrating our model's effectiveness
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Accuracy Comparison */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card-strong p-6"
          >
            <h3 className="font-display font-bold text-xl text-foreground mb-6">
              Model Comparison
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={accuracyData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis domain={[85, 100]} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '12px'
                  }} 
                />
                <Bar dataKey="accuracy" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Accuracy %" />
                <Bar dataKey="recall" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} name="Recall %" />
                <Bar dataKey="f1" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} name="F1-Score %" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* ROC Curve */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card-strong p-6"
          >
            <h3 className="font-display font-bold text-xl text-foreground mb-2">
              ROC Curve
            </h3>
            <p className="text-sm text-muted-foreground mb-4">AUC = 0.987</p>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={rocData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="fpr" 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  label={{ value: 'False Positive Rate', position: 'bottom', fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  label={{ value: 'True Positive Rate', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '12px'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="tpr" 
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary) / 0.2)"
                  strokeWidth={2}
                />
                <Line 
                  type="linear" 
                  dataKey="fpr" 
                  stroke="hsl(var(--muted-foreground) / 0.5)" 
                  strokeDasharray="5 5"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Training History */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card-strong p-6"
          >
            <h3 className="font-display font-bold text-xl text-foreground mb-6">
              Training History
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={trainingHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="epoch" 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  label={{ value: 'Epochs', position: 'bottom', fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  domain={[60, 100]} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '12px'
                  }} 
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="train" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))' }}
                  name="Training Accuracy"
                />
                <Line 
                  type="monotone" 
                  dataKey="val" 
                  stroke="hsl(var(--accent))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--accent))' }}
                  name="Validation Accuracy"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Class-wise Accuracy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="glass-card-strong p-6"
          >
            <h3 className="font-display font-bold text-xl text-foreground mb-6">
              Class-wise Accuracy
            </h3>
            <div className="space-y-6">
              {classAccuracy.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-foreground">{item.name}</span>
                    <span className="font-bold" style={{ color: item.fill }}>{item.value}%</span>
                  </div>
                  <div className="h-4 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${item.value}%` } : {}}
                      transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.fill }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Metrics Summary */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-border">
              {[
                { label: 'Precision', value: '97.3%' },
                { label: 'Recall', value: '96.8%' },
                { label: 'F1-Score', value: '97.0%' },
              ].map((metric) => (
                <div key={metric.label} className="text-center">
                  <div className="text-2xl font-bold gradient-text">{metric.value}</div>
                  <div className="text-xs text-muted-foreground">{metric.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Total Training Images', value: '8,500+' },
            { label: 'Validation Split', value: '20%' },
            { label: 'Training Epochs', value: '35' },
            { label: 'Inference Time', value: '<100ms' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card p-4 text-center">
              <div className="text-2xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PerformanceSection;