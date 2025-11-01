import { useState, useRef } from "react";
import { Upload, Sparkles, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import heroImage from "@/assets/hero-fashion.jpg";

const Home = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [gender, setGender] = useState("");
  const [occupation, setOccupation] = useState("");
  const [occasion, setOccasion] = useState("");
  const [skinColor, setSkinColor] = useState("");
  const [height, setHeight] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      toast.success("Photo uploaded successfully!");
    } else {
      toast.error("Please upload an image file");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      toast.success("Photo uploaded successfully!");
    }
  };

  const handleCameraClick = () => {
    cameraInputRef.current?.click();
  };

  const handleGenerateStyle = () => {
    if (!selectedFile || !gender || !occupation || !occasion || !skinColor || !height) {
      toast.error("Please fill in all fields");
      return;
    }
    navigate("/final");
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-soft py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="Fashion background" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Discover Your Perfect Look with AI ✨
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Let artificial intelligence curate personalized fashion and beauty recommendations just for you
            </p>
          </div>
        </div>
      </section>

      {/* Upload & Selection Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-card rounded-3xl shadow-card p-8 md:p-12 animate-fade-in-up">
              {/* Upload Zone */}
              <div className="mb-8">
                <label className="block text-lg font-semibold mb-4">Upload Your Photo</label>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-12 text-center transition-smooth cursor-pointer glow-hover ${
                    isDragging ? "border-primary bg-primary/5" : "border-border"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <input
                    ref={cameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleFileChange}
                    className="hidden"
                    id="camera-upload"
                  />
                  
                  {previewUrl ? (
                    <div className="space-y-4">
                      <img src={previewUrl} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-card" />
                      <p className="text-sm text-muted-foreground">{selectedFile?.name}</p>
                      <div className="flex gap-3 justify-center">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Upload className="mr-2 h-4 w-4" />
                          Change Photo
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handleCameraClick}
                        >
                          <Camera className="mr-2 h-4 w-4" />
                          Take Photo
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <Upload className="h-16 w-16 mx-auto mb-4 text-primary animate-float" />
                      <p className="text-lg font-medium mb-4">Drag & drop your photo here</p>
                      <p className="text-sm text-muted-foreground mb-4">or</p>
                      <div className="flex gap-3 justify-center">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Upload className="mr-2 h-4 w-4" />
                          Browse Files
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handleCameraClick}
                        >
                          <Camera className="mr-2 h-4 w-4" />
                          Open Camera
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Selection Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium mb-2">Gender</label>
                  <Select value={gender} onValueChange={setGender}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Occupation</label>
                  <Select value={occupation} onValueChange={setOccupation}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select occupation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="creative">Creative</SelectItem>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="entrepreneur">Entrepreneur</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Occasion</label>
                  <Select value={occasion} onValueChange={setOccasion}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select occasion" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="party">Party</SelectItem>
                      <SelectItem value="ethnic">Ethnic</SelectItem>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="formal">Formal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Skin Color</label>
                  <Select value={skinColor} onValueChange={setSkinColor}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select skin color" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fair">Fair</SelectItem>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="olive">Olive</SelectItem>
                      <SelectItem value="tan">Tan</SelectItem>
                      <SelectItem value="brown">Brown</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Height</label>
                  <Select value={height} onValueChange={setHeight}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select height" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="below150">Below 150 cm (4'11")</SelectItem>
                      <SelectItem value="150-160">150-160 cm (4'11"-5'3")</SelectItem>
                      <SelectItem value="160-170">160-170 cm (5'3"-5'7")</SelectItem>
                      <SelectItem value="170-180">170-180 cm (5'7"-5'11")</SelectItem>
                      <SelectItem value="180-190">180-190 cm (5'11"-6'3")</SelectItem>
                      <SelectItem value="above190">Above 190 cm (6'3")</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerateStyle}
                className="w-full gradient-lavender-peach border-0 text-lg py-6 glow-hover text-white"
                size="lg"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Generate My Style
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 gradient-soft">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose AuraFit?</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "AI-Powered",
                description: "Advanced machine learning algorithms analyze your preferences",
              },
              {
                title: "Personalized",
                description: "Recommendations tailored to your unique style and occasion",
              },
              {
                title: "Instant Results",
                description: "Get fashion insights and suggestions in seconds",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 shadow-card glow-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
