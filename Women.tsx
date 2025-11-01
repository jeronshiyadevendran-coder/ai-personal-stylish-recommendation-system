import { useState } from "react";
import { Heart, Sparkles, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import womenFashionImage from "@/assets/women-fashion.jpg";

const outfitData = [
  {
    id: 1,
    name: "Elegant Evening Dress",
    description: "Flowing gown perfect for special occasions",
    occasion: "Party",
    color: "Lavender",
    style: "Elegant",
  },
  {
    id: 2,
    name: "Business Chic",
    description: "Tailored blazer with matching trousers",
    occasion: "Professional",
    color: "Navy",
    style: "Professional",
  },
  {
    id: 3,
    name: "Casual Comfort",
    description: "Relaxed fit dress with modern cuts",
    occasion: "Casual",
    color: "Peach",
    style: "Casual",
  },
  {
    id: 4,
    name: "Traditional Saree",
    description: "Handcrafted saree with intricate designs",
    occasion: "Ethnic",
    color: "Gold",
    style: "Ethnic",
  },
  {
    id: 5,
    name: "Summer Vibes",
    description: "Light cotton outfit with floral patterns",
    occasion: "Casual",
    color: "Pastel",
    style: "Casual",
  },
  {
    id: 6,
    name: "Power Suit",
    description: "Confident and stylish pantsuit",
    occasion: "Professional",
    color: "Charcoal",
    style: "Professional",
  },
];

const Women = () => {
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [filterStyle, setFilterStyle] = useState<string>("all");
  const [filterColor, setFilterColor] = useState<string>("all");
  const [filterOccasion, setFilterOccasion] = useState<string>("all");

  const toggleWishlist = (id: number) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
      toast.success("Removed from wishlist");
    } else {
      setWishlist([...wishlist, id]);
      toast.success("Added to wishlist!");
    }
  };

  const filteredOutfits = outfitData.filter((outfit) => {
    return (
      (filterStyle === "all" || outfit.style === filterStyle) &&
      (filterColor === "all" || outfit.color === filterColor) &&
      (filterOccasion === "all" || outfit.occasion === filterOccasion)
    );
  });

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Women's Style Collection
          </h1>
          <p className="text-xl text-muted-foreground">
            AI-curated outfits for every woman's unique style
          </p>
        </div>

        {/* Filters */}
        <div className="max-w-4xl mx-auto mb-8 bg-card rounded-2xl p-6 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Filter Options</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Style</label>
              <Select value={filterStyle} onValueChange={setFilterStyle}>
                <SelectTrigger>
                  <SelectValue placeholder="All Styles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Styles</SelectItem>
                  <SelectItem value="Elegant">Elegant</SelectItem>
                  <SelectItem value="Professional">Professional</SelectItem>
                  <SelectItem value="Casual">Casual</SelectItem>
                  <SelectItem value="Ethnic">Ethnic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Color</label>
              <Select value={filterColor} onValueChange={setFilterColor}>
                <SelectTrigger>
                  <SelectValue placeholder="All Colors" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Colors</SelectItem>
                  <SelectItem value="Lavender">Lavender</SelectItem>
                  <SelectItem value="Navy">Navy</SelectItem>
                  <SelectItem value="Peach">Peach</SelectItem>
                  <SelectItem value="Gold">Gold</SelectItem>
                  <SelectItem value="Pastel">Pastel</SelectItem>
                  <SelectItem value="Charcoal">Charcoal</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Occasion</label>
              <Select value={filterOccasion} onValueChange={setFilterOccasion}>
                <SelectTrigger>
                  <SelectValue placeholder="All Occasions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Occasions</SelectItem>
                  <SelectItem value="Party">Party</SelectItem>
                  <SelectItem value="Professional">Professional</SelectItem>
                  <SelectItem value="Casual">Casual</SelectItem>
                  <SelectItem value="Ethnic">Ethnic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Outfits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredOutfits.map((outfit, index) => (
            <Card
              key={outfit.id}
              className="overflow-hidden shadow-card glow-hover transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-64 bg-gradient-soft overflow-hidden">
                <img
                  src={womenFashionImage}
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

        {filteredOutfits.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No outfits match your filters. Try adjusting them!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Women;
