import { Search } from "lucide-react";
import { useState } from "react";
import SalonCard from "./SalonCard";

const MOCK_SALONS = [
  { id: 1, name: "Luxe Hair Studio", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop", rating: 4.8, location: "Downtown, 2nd Ave", waitTime: "~15 min", queueCount: 3, status: "open" as const },
  { id: 2, name: "The Gentleman's Cut", image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=400&fit=crop", rating: 4.6, location: "Midtown, 5th St", waitTime: "~30 min", queueCount: 5, status: "busy" as const },
  { id: 3, name: "Bella Salon & Spa", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop", rating: 4.9, location: "Uptown, Park Blvd", waitTime: "~10 min", queueCount: 1, status: "open" as const },
  { id: 4, name: "Urban Blades", image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&h=400&fit=crop", rating: 4.5, location: "East Side, Oak Lane", waitTime: "~25 min", queueCount: 4, status: "open" as const },
  { id: 5, name: "Crown & Glory", image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&h=400&fit=crop", rating: 4.7, location: "West End, Elm Drive", waitTime: "~20 min", queueCount: 2, status: "open" as const },
  { id: 6, name: "Shear Perfection", image: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=600&h=400&fit=crop", rating: 4.4, location: "South Bay, Vine St", waitTime: "Closed", queueCount: 0, status: "closed" as const },
];

const SalonListSection = () => {
  const [search, setSearch] = useState("");
  const filtered = MOCK_SALONS.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="salons" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
            Nearby Salons
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Browse salons near you, check live queues, and join with one tap.
          </p>
        </div>

        <div className="max-w-md mx-auto mb-10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search salons or locations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 rounded-2xl border border-outline-variant bg-card pl-12 pr-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((salon, i) => (
            <SalonCard key={salon.id} {...salon} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground mt-8">No salons found matching "{search}"</p>
        )}
      </div>
    </section>
  );
};

export default SalonListSection;
