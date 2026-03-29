import { motion } from "framer-motion";
import { Search, Scissors, Clock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-salon.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Modern salon interior"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/30" />
      </div>

      <div className="container relative z-10 py-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm mb-6">
              <Sparkles className="h-4 w-4" />
              AI-Powered Queue Management
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6"
            style={{ color: "hsl(0, 0%, 100%)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Skip the Wait.
            <br />
            <span className="gradient-primary bg-clip-text text-transparent">
              Cut the Queue.
            </span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl mb-8 max-w-lg"
            style={{ color: "hsl(220, 14%, 80%)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Join the live queue from anywhere. Get real-time wait estimates powered by AI. Walk in right on time.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button variant="gradient" size="xl" onClick={() => window.location.href = "https://app.snippr.in/auth?role=customer"}>
              <Search className="h-5 w-5" />
              Find a Salon
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              onClick={() => window.location.href = "https://app.snippr.in/auth?role=owner"}
            >
              <Scissors className="h-5 w-5" />
              I'm a Salon Owner
            </Button>
          </motion.div>

          <motion.div
            className="flex gap-8 mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {[
              { icon: Clock, label: "Real-time ETA" },
              { icon: Scissors, label: "500+ Salons" },
              { icon: Sparkles, label: "AI Suggestions" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2" style={{ color: "hsl(220, 14%, 75%)" }}>
                <item.icon className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
