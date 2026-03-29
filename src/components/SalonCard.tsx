import { motion } from "framer-motion";
import { Star, Clock, Users, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SalonCardProps {
  name: string;
  image: string;
  rating: number;
  location: string;
  waitTime: string;
  queueCount: number;
  status: "open" | "busy" | "closed";
  index: number;
}

const statusConfig = {
  open: { label: "Open", className: "bg-accent/15 text-accent border-accent/30" },
  busy: { label: "Busy", className: "bg-destructive/15 text-destructive border-destructive/30" },
  closed: { label: "Closed", className: "bg-muted text-muted-foreground border-muted" },
};

const SalonCard = ({ name, image, rating, location, waitTime, queueCount, status, index }: SalonCardProps) => {
  const statusInfo = statusConfig[status];

  return (
    <motion.div
      className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 cursor-pointer border border-outline-variant"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3">
          <Badge variant="outline" className={`backdrop-blur-md border ${statusInfo.className}`}>
            {statusInfo.label}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-foreground/70 px-2.5 py-1 backdrop-blur-sm">
          <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-semibold" style={{ color: "hsl(0, 0%, 100%)" }}>{rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3 className="font-bold text-lg text-card-foreground">{name}</h3>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span className="text-sm">{location}</span>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-primary" />
            <span className="text-sm font-medium">{waitTime}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Users className="h-3.5 w-3.5 text-accent" />
            <span className="text-sm font-medium">{queueCount} in queue</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SalonCard;
