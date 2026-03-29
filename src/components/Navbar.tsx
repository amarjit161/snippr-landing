import { Scissors, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { useState } from "react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-outline-variant bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="Snippr AI" className="h-8 w-8" />
          <span className="text-xl font-extrabold tracking-tight text-foreground">
            Snippr
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <a href="#salons" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Browse Salons
          </a>
          <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            How It Works
          </a>
          <Button variant="gradient" size="sm" onClick={() => window.location.href = "https://app.snippr.in/auth?role=customer"}>
            Get Started
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-outline-variant bg-background px-4 pb-4 space-y-3">
          <a href="#salons" className="block text-sm font-medium text-muted-foreground py-2">
            Browse Salons
          </a>
          <a href="#how-it-works" className="block text-sm font-medium text-muted-foreground py-2">
            How It Works
          </a>
          <Button variant="gradient" size="default" className="w-full" onClick={() => window.location.href = "https://app.snippr.in/auth?role=customer"}>
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
