import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Leaf } from "lucide-react";
import leafFloating from "@/assets/leaf-floating.png";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-sky opacity-95" />
      
      {/* Animated Blobs */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-lime/20 blur-3xl animate-blob" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-secondary/25 blur-3xl animate-blob-delayed" />
      
      {/* Decorative Leaves */}
      <motion.img
        src={leafFloating}
        alt=""
        className="absolute top-16 left-10 w-28 h-28 opacity-25"
        animate={{ rotate: [0, 12, 0], y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.img
        src={leafFloating}
        alt=""
        className="absolute bottom-16 right-10 w-36 h-36 opacity-20"
        animate={{ rotate: [0, -12, 0], y: [0, 10, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Project Info */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                CocoLeafAI
              </h3>
            </div>
            <p className="text-white/85 mb-6 max-w-md text-lg leading-relaxed">
              A deep learning system for detecting yellowing disease and whitefly infestation in coconut leaves, 
              providing instant precaution recommendations for healthy farming.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {[Github, Linkedin, Twitter].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.15, y: -3 }}
                  className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center hover:bg-white/25 transition-all border border-white/20"
                >
                  <Icon className="w-5 h-5 text-white" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white text-lg mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['About Project', 'How It Works', 'Upload Image', 'Disease Info', 'Model Performance'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().replace(/\s/g, '-')}`}
                    className="text-white/75 hover:text-white transition-colors text-sm font-medium flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white text-lg mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-secondary/30 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-secondary" />
                </div>
                <span className="text-white/85 text-sm">
                  bharathklumar.palanisamy@gmail.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-secondary/30 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-secondary" />
                </div>
                <span className="text-white/85 text-sm">
                  +91 6381464268
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-secondary/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-secondary" />
                </div>
                <span className="text-white/85 text-sm">
                  Department of Information Technology<br />
                  Dr.N.G.P Institute Of Technology, Coimbatore
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/25 my-12" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row md:justify-between items-center gap-4 text-center md:text-left">
          <p className="text-white/70 text-sm">
            © 2025 Coconut Leaf Disease Detection System
          </p>
          <p className="text-white/60 text-xs flex items-center gap-2">
            Built with <span className="text-red-300">❤</span> for Healthy Coconut Farming
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;