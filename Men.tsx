import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { toast } from "sonner";
import menFashionImage from "@/assets/men-fashion.jpg";

const outfitData = [
  {
    id: 1,
    name: "Professional Suit",
    description: "Classic navy blue suit perfect for office meetings",
    occasion: "Professional",
    color: "Navy Blue",
  },
  {
    id: 2,
    name: "Casual Chic",
    description: "Relaxed fit jeans with a premium cotton shirt",
    occasion: "Casual",
    color: "Denim & White",
  },
  {
    id: 3,
    name: "Party Ready",
    description: "Sleek black blazer with fitted trousers",
    occasion: "Party",
    color: "Black",
  },
  {
    id: 4,
    name: "Ethnic Elegance",
    description: "Traditional kurta with modern slim fit",
    occasion: "Ethnic",
    color: "Ivory & Gold",
  },
  {
    id: 5,
    name: "Weekend Vibes",
    description: "Comfortable polo shirt with chinos",
    occasion: "Casual",
    color: "Pastel",
  },
  {
    id: 6,
    name: "Formal Excellence",
    description: "Charcoal grey three-piece suit",
    occasion: "Formal",
    color: "Charcoal",
  },
];

const Men = () => {
  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (id: number) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
      toast.success("Removed from wishlist");
    } else {
      setWishlist([...wishlist, id]);
      toast.success("Added to wishlist!");
    }
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Men's Style Collection
          </h1>
          <p className="text-xl text-muted-foreground">
            AI-curated outfits tailored for the modern man
          </p>
        </div>

        {/* Outfits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {outfitData.map((outfit, index) => (
            <Card
              key={outfit.id}
              className="overflow-hidden shadow-card glow-hover transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-64 bg-gradient-soft overflow-hidden">
                <img
                  src={menFashionImage}
                  alt={outfit.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <button
                    onClick={() => toggleWishlist(outfit.id)}
                    className="p-2 rounded-full bg-card/80 backdrop-blur-sm transition-smooth hover:bg-card"
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        wishlist.includes(outfit.id)
                          ? "fill-primary text-primary"
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{outfit.name}</h3>
                <p className="text-muted-foreground mb-3">{outfit.description}</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {outfit.occasion}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                    {outfit.color}
                  </span>
                </div>
              </CardContent>

              <CardFooter>
                <Button className="w-full glow-hover" variant="outline">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Try Similar
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Men;
