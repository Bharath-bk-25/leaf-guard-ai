import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useCallback } from "react";
import { Upload, Image, Loader2, CheckCircle, AlertTriangle, Bug, Leaf, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import AnimatedBackground from "./AnimatedBackground";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ?? "https://bharath066-leaf-analyzer.hf.space"
).replace(/\/$/, "");

type ResultType = 'healthy' | 'yellowing' | 'whitefly' | null;

interface DetectionResult {
  type: ResultType;
  disease_impact: number;
  description: string;
  precautions: string[];
  advice?: {
    english: string;
    tamil: string;
  };
}

interface GradioPrediction {
  "🍃 Prediction": string;
  "📊 Confidence": string;
}

const getResultData = (leafType: string, disease_impact: number, advice?: DetectionResult["advice"]): DetectionResult => {
  const normalizedType = leafType.toLowerCase();
  if (normalizedType !== "healthy" && normalizedType !== "yellowing" && normalizedType !== "whitefly") {
    throw new Error("The Hugging Face Space returned an unknown leaf type");
  }
  const type: ResultType = normalizedType;
  
  const descriptions: Record<string, string> = {
    healthy: "The coconut leaf appears healthy with no visible signs of disease or pest infestation. The leaf shows good coloration and structure.",
    yellowing: "Yellowing disease detected. This condition is caused by phytoplasma and affects coconut palm productivity significantly if left untreated.",
    whitefly: "Whitefly infestation detected. These pests cause sooty mold growth and weaken the palm by sucking sap from leaves."
  };

  const precautionsMap: Record<string, string[]> = {
    healthy: [
      "Continue regular watering and fertilization schedule",
      "Monitor regularly for early signs of disease",
      "Maintain proper drainage around palm base",
      "Apply preventive neem oil spray monthly"
    ],
    yellowing: [
      "Remove and destroy severely affected fronds",
      "Apply balanced NPK fertilizer with micronutrients",
      "Ensure adequate irrigation during dry periods",
      "Inject affected palms with oxytetracycline",
      "Control leafhopper vectors with appropriate insecticides"
    ],
    whitefly: [
      "Spray neem oil solution (5ml per liter of water)",
      "Release natural predators like Encarsia formosa",
      "Remove heavily infested leaves and burn them",
      "Apply yellow sticky traps to monitor population",
      "Use systemic insecticides for severe infestations"
    ]
  };

  return {
    type,
    disease_impact,
    description: descriptions[type || 'healthy'],
    precautions: precautionsMap[type || 'healthy'],
    advice
  };
};

const analyzeWithGradio = async (imageData: string): Promise<GradioPrediction> => {
  const submitResponse = await fetch(`${API_BASE_URL}/call/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: [imageData] }),
  });

  if (!submitResponse.ok) {
    throw new Error("Failed to submit the image to the Hugging Face Space");
  }

  const submission: unknown = await submitResponse.json();
  if (
    typeof submission !== "object" ||
    submission === null ||
    !("event_id" in submission) ||
    typeof submission.event_id !== "string"
  ) {
    throw new Error("The Hugging Face Space returned an invalid response");
  }

  const resultResponse = await fetch(
    `${API_BASE_URL}/call/predict/${encodeURIComponent(submission.event_id)}`,
  );
  if (!resultResponse.ok) {
    throw new Error("Failed to retrieve the analysis from the Hugging Face Space");
  }

  const resultText = await resultResponse.text();
  const dataLine = resultText.split(/\r?\n/).filter((line) => line.startsWith("data: ")).pop();
  if (!dataLine) {
    throw new Error("The Hugging Face Space did not return an analysis result");
  }

  const output: unknown = JSON.parse(dataLine.slice("data: ".length));
  const prediction = Array.isArray(output) ? output[0] : null;
  if (
    typeof prediction !== "object" ||
    prediction === null ||
    !("🍃 Prediction" in prediction) ||
    typeof prediction["🍃 Prediction"] !== "string" ||
    !("📊 Confidence" in prediction) ||
    typeof prediction["📊 Confidence"] !== "string"
  ) {
    throw new Error("The Hugging Face Space returned an unexpected analysis result");
  }

  return {
    "🍃 Prediction": prediction["🍃 Prediction"],
    "📊 Confidence": prediction["📊 Confidence"],
  };
};

const UploadSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [dragActive, setDragActive] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFile = (file: File) => {
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const analyzeImage = async () => {
    if (!selectedFile || !selectedImage) return;
    
    setIsAnalyzing(true);
    
    try {
      const resultData = await analyzeWithGradio(selectedImage);
      const confidence = Number.parseFloat(resultData["📊 Confidence"].replace("%", ""));
      if (!Number.isFinite(confidence)) {
        throw new Error("The Hugging Face Space returned an invalid confidence score");
      }

      const detectionResult = getResultData(
        resultData["🍃 Prediction"],
        confidence,
      );
      
      setResult(detectionResult);
      
    } catch (error) {
      console.error('Analysis error:', error);
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Failed to analyze image. Please ensure the backend server is running.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setResult(null);
  };

  const getResultStyles = (type: ResultType) => {
    switch (type) {
      case 'healthy':
        return { 
          bg: 'bg-healthy/15', 
          border: 'border-healthy/50',
          icon: Leaf,
          iconColor: 'text-healthy',
          gradient: 'from-healthy to-lime',
          glow: 'shadow-[0_0_30px_hsl(145_85%_40%/0.3)]'
        };
      case 'yellowing':
        return { 
          bg: 'bg-yellowing/15', 
          border: 'border-yellowing/50',
          icon: AlertTriangle,
          iconColor: 'text-yellowing',
          gradient: 'from-yellowing to-yellow-400',
          glow: 'shadow-[0_0_30px_hsl(42_100%_50%/0.3)]'
        };
      case 'whitefly':
        return { 
          bg: 'bg-whitefly/15', 
          border: 'border-whitefly/50',
          icon: Bug,
          iconColor: 'text-whitefly',
          gradient: 'from-whitefly to-red-400',
          glow: 'shadow-[0_0_30px_hsl(0_90%_55%/0.3)]'
        };
      default:
        return { 
          bg: 'bg-muted', 
          border: 'border-border',
          icon: Image,
          iconColor: 'text-muted-foreground',
          gradient: 'from-muted to-muted',
          glow: ''
        };
    }
  };

  return (
    <section id="upload" className="py-28 relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground variant="section" />
      
      {/* Colorful accents */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-primary to-accent" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.span 
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-secondary/25 to-yellow-400/15 text-foreground text-sm font-bold mb-5 border border-secondary/30"
          >
            <Sparkles className="w-4 h-4 text-secondary" />
            Disease Detection
          </motion.span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            Analyze Your{" "}
            <span className="gradient-text-warm">Coconut Leaf</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Upload a clear image of your coconut leaf and get instant disease detection results with treatment recommendations
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card-strong p-8 md:p-12"
          >
            {!selectedImage ? (
              <div
                className={`relative border-3 border-dashed rounded-3xl p-14 text-center transition-all duration-500 ${
                  dragActive 
                    ? 'border-primary bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 scale-[1.02]' 
                    : 'border-border hover:border-primary/60 hover:bg-gradient-to-br hover:from-primary/5 hover:via-secondary/5 hover:to-accent/5'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                
                <motion.div
                  animate={{ y: dragActive ? -8 : 0 }}
                  className="space-y-5"
                >
                  <motion.div 
                    className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-primary via-accent to-sky flex items-center justify-center shadow-xl"
                    animate={{ rotate: dragActive ? 5 : 0 }}
                  >
                    <Upload className="w-12 h-12 text-white" />
                  </motion.div>
                  
                  <div>
                    <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                      Drag & Drop Your Image
                    </h3>
                    <p className="text-muted-foreground text-lg">
                      or click to browse from your device
                    </p>
                  </div>
                  
                  <p className="text-sm text-muted-foreground/70">
                    Supports: JPG, PNG, WEBP (Max 10MB)
                  </p>
                </motion.div>
              </div>
            ) : (
              <div className="space-y-7">
                {/* Image Preview */}
                <div className="relative">
                  <div className="aspect-video relative rounded-2xl overflow-hidden bg-muted border-2 border-border">
                    <img
                      src={selectedImage}
                      alt="Uploaded leaf"
                      className="w-full h-full object-contain"
                    />
                    {isAnalyzing && (
                      <div className="absolute inset-0 bg-background/85 backdrop-blur-sm flex items-center justify-center">
                        <div className="text-center">
                          <div className="relative">
                            <Loader2 className="w-16 h-16 text-primary animate-spin mx-auto mb-4" />
                            <div className="absolute inset-0 w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-primary via-secondary to-accent opacity-30 animate-ping" />
                          </div>
                          <p className="font-display font-bold text-foreground text-lg">Analyzing leaf...</p>
                          <p className="text-sm text-muted-foreground mt-1">Processing through EfficientNet CNN</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <button
                    onClick={clearImage}
                    className="absolute top-3 right-3 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-destructive/20 hover:text-destructive transition-colors shadow-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Actions */}
                {!result && !isAnalyzing && (
                  <div className="flex justify-center">
                    <Button
                      size="lg"
                      onClick={analyzeImage}
                      className="btn-glow gradient-bg-vibrant text-white px-12 py-7 text-lg font-bold rounded-2xl hover:shadow-2xl transition-all hover:-translate-y-1 hover:scale-105"
                    >
                      <Sparkles className="w-6 h-6 mr-2" />
                      Detect Disease
                    </Button>
                  </div>
                )}

                {/* Results */}
                {result && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`rounded-3xl p-8 ${getResultStyles(result.type).bg} border-2 ${getResultStyles(result.type).border} ${getResultStyles(result.type).glow}`}
                  >
                    <div className="flex items-start gap-5 mb-7">
                      <div className={`w-18 h-18 rounded-2xl bg-gradient-to-br ${getResultStyles(result.type).gradient} flex items-center justify-center shrink-0 shadow-lg`}>
                        {(() => {
                          const IconComponent = getResultStyles(result.type).icon;
                          return <IconComponent className="w-9 h-9 text-white" />;
                        })()}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-display text-2xl font-bold text-foreground capitalize">
                            {result.type === 'healthy' ? 'Healthy Leaf' : 
                             result.type === 'yellowing' ? 'Yellowing Disease' : 
                             'Whitefly Infestation'}
                          </h3>
                          <CheckCircle className={`w-6 h-6 ${getResultStyles(result.type).iconColor}`} />
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-foreground/85 mb-7 text-lg leading-relaxed">{result.description}</p>
                    
                    {/* Expert Advice Section */}
                    {result.advice && (
                      <div className="bg-background/50 rounded-2xl p-6 mb-6">
                        <h4 className="font-display font-bold text-foreground mb-4 flex items-center gap-2 text-lg">
                          <span className={`w-8 h-8 rounded-full bg-gradient-to-br ${getResultStyles(result.type).gradient} flex items-center justify-center text-sm text-white font-bold`}>💡</span>
                          Expert Advice
                        </h4>
                        <div className="space-y-3">
                          <p className="text-foreground/90">{result.advice.english}</p>
                          <p className="text-foreground/70 italic border-l-2 border-primary/30 pl-3">{result.advice.tamil}</p>
                        </div>
                      </div>
                    )}

                    <div className="bg-background/50 rounded-2xl p-6">
                      <h4 className="font-display font-bold text-foreground mb-4 flex items-center gap-2 text-lg">
                        <span className={`w-8 h-8 rounded-full bg-gradient-to-br ${getResultStyles(result.type).gradient} flex items-center justify-center text-sm text-white font-bold`}>!</span>
                        Recommended Precautions
                      </h4>
                      <ul className="space-y-3">
                        {result.precautions.map((precaution, index) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                            className="flex items-start gap-3"
                          >
                            <span className={`w-6 h-6 rounded-full ${getResultStyles(result.type).bg} flex items-center justify-center shrink-0 mt-0.5`}>
                              <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${getResultStyles(result.type).gradient}`} />
                            </span>
                            <span className="text-foreground/80">{precaution}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-6 border-t border-border/50 flex justify-center">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={clearImage}
                        className="font-bold px-8 py-6 rounded-xl hover:bg-primary/10 hover:border-primary/50"
                      >
                        Analyze Another Image
                      </Button>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default UploadSection;