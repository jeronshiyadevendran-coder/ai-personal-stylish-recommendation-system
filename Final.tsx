import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Progress } from "@/components/ui/progress";

const Final = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsAnalyzing(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);

    return () => clearInterval(timer);
  }, []);

  const recommendation = {
    outfit: "Elegant Professional Ensemble",
    description: "A perfectly tailored navy blazer paired with slim-fit trousers and a crisp white shirt",
    confidence: 94,
    colorPalette: ["#2C3E50", "#FFFFFF", "#C4B5E8", "#FFD4C4"],
    beautyTips: [
      "Opt for a natural, dewy makeup look to complement the professional attire",
      "Consider a sleek low bun or soft waves for a polished appearance",
      "Add subtle gold accessories for an elegant touch",
    ],
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {isAnalyzing ? (
          <div className="max-w-2xl mx-auto text-center animate-fade-in">
            <div className="mb-8">
              <Sparkles className="h-16 w-16 mx-auto text-primary animate-glow-pulse mb-4" />
              <h2 className="text-3xl font-bold mb-2">Analyzing Your Style...</h2>
              <p className="text-muted-foreground">Our AI is crafting the perfect look for you</p>
            </div>
            <Progress value={progress} className="h-3" />
            <p className="mt-4 text-sm text-muted-foreground">{progress}% Complete</p>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto animate-fade-in">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Your Perfect Look ✨
              </h1>
              <p className="text-xl text-muted-foreground">AI-powered recommendation tailored just for you</p>
            </div>

            {/* Main Content */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              {/* User Photo Card */}
              <Card className="shadow-card glow-hover">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Your Photo</h3>
                  <div className="aspect-square bg-gradient-soft rounded-2xl flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <p className="text-sm">Your uploaded photo</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendation Card */}
              <Card className="shadow-card glow-hover">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">AI Recommendation</h3>
                  <div className="aspect-square bg-gradient-lavender-peach rounded-2xl flex items-center justify-center mb-4">
                    <div className="text-center p-6">
                      <Sparkles className="h-12 w-12 mx-auto mb-3 text-white" />
                      <p className="text-white font-semibold">{recommendation.outfit}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Confidence Score</span>
                    <span className="text-2xl font-bold text-primary">{recommendation.confidence}%</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Details Section */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              {/* Description */}
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-3">Outfit Details</h3>
                  <p className="text-muted-foreground">{recommendation.description}</p>
                </CardContent>
              </Card>

              {/* Color Palette */}
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-3">Color Palette</h3>
                  <div className="flex gap-3">
                    {recommendation.colorPalette.map((color, index) => (
                      <div key={index} className="flex-1">
                        <div
                          className="aspect-square rounded-xl shadow-md transition-transform hover:scale-110"
                          style={{ backgroundColor: color }}
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Beauty Tips */}
            <Card className="shadow-card mb-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Beauty & Styling Suggestions</h3>
                <ul className="space-y-3">
                  {recommendation.beautyTips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate("/")}
                className="gradient-lavender-peach border-0 glow-hover"
                size="lg"
              >
                <RefreshCw className="mr-2 h-5 w-5" />
                Try Again
              </Button>
              <Button onClick={() => navigate("/projection")} variant="outline" size="lg" className="glow-hover">
                View Dashboard
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Final;
