import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Users, Palette, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const colorData = [
  { name: "Lavender", value: 35, color: "#C4B5E8" },
  { name: "Peach", value: 28, color: "#FFD4C4" },
  { name: "Navy", value: 20, color: "#2C3E50" },
  { name: "Gold", value: 17, color: "#F4D03F" },
];

const outfitTypeData = [
  { occasion: "Professional", count: 45 },
  { occasion: "Casual", count: 65 },
  { occasion: "Party", count: 30 },
  { occasion: "Ethnic", count: 25 },
  { occasion: "Formal", count: 20 },
];

const trendData = [
  { month: "Jan", recommendations: 120 },
  { month: "Feb", recommendations: 145 },
  { month: "Mar", recommendations: 165 },
  { month: "Apr", recommendations: 180 },
  { month: "May", recommendations: 220 },
  { month: "Jun", recommendations: 250 },
];

const Projection = () => {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AI Style Projection Dashboard
          </h1>
          <p className="text-xl text-muted-foreground">
            Analyze trends and insights from your AI recommendations
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12 max-w-7xl mx-auto">
          {[
            { title: "Total Recommendations", value: "1,250", icon: TrendingUp, color: "text-primary" },
            { title: "Active Users", value: "847", icon: Users, color: "text-accent" },
            { title: "Color Preferences", value: "4", icon: Palette, color: "text-secondary" },
            { title: "Occasions Covered", value: "5", icon: Calendar, color: "text-primary" },
          ].map((stat, index) => (
            <Card
              key={index}
              className="shadow-card glow-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <stat.icon className={`h-10 w-10 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Color Preferences Pie Chart */}
          <Card className="shadow-card animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle>Most Popular Colors</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={colorData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {colorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Outfit Types Bar Chart */}
          <Card className="shadow-card animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <CardHeader>
              <CardTitle>Recommendations by Occasion</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={outfitTypeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="occasion" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Trend Line Chart */}
          <Card className="shadow-card lg:col-span-2 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <CardHeader>
              <CardTitle>Monthly Recommendation Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="recommendations" fill="hsl(var(--accent))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Insights Section */}
        <div className="mt-12 max-w-7xl mx-auto">
          <Card className="shadow-card gradient-soft animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <CardHeader>
              <CardTitle>AI Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Lavender</strong> is the most preferred color among users,
                    appearing in 35% of all recommendations.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Casual outfits</strong> dominate preferences, suggesting
                    users prioritize comfort and versatility.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <p className="text-muted-foreground">
                    Recommendation activity has increased by <strong className="text-foreground">108%</strong> over
                    the past 6 months.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Projection;
