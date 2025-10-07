import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { TrendingUp, DollarSign, Activity } from "lucide-react";

const MarketAnalysis = () => {
  const priceHistory = [1.58, 1.62, 1.55, 1.68, 1.63, 1.70, 1.65];

  return (
    <div className="min-h-screen gradient-cosmic">
      <div className="mr-64 p-8">
        <div className="max-w-7xl mx-auto">
          <header className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Market Analysis</h1>
            <p className="text-muted-foreground">Real-time electricity market insights</p>
          </header>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow hover:scale-105 transition-transform duration-300 animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">Current Price</h3>
                <DollarSign className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold mb-2">$1.65</p>
              <p className="text-sm text-accent flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                +3.2% from yesterday
              </p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow hover:scale-105 transition-transform duration-300 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">24h Volume</h3>
                <Activity className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold mb-2">2,458 kWh</p>
              <p className="text-sm text-muted-foreground">Across 142 trades</p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow hover:scale-105 transition-transform duration-300 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">Avg. Price (7d)</h3>
                <TrendingUp className="h-5 w-5 text-secondary" />
              </div>
              <p className="text-3xl font-bold mb-2">$1.63</p>
              <p className="text-sm text-muted-foreground">Stable market conditions</p>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <h3 className="text-xl font-bold mb-4">Price History (7 Days)</h3>
              <div className="h-64 flex items-end justify-between gap-2">
                {priceHistory.map((price, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs font-bold">${price}</span>
                    <div 
                      className="w-full bg-gradient-aurora rounded-t-lg transition-all duration-500 hover:opacity-80"
                      style={{ height: `${(price / 1.7) * 100}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 text-xs text-muted-foreground">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up" style={{ animationDelay: "0.4s" }}>
              <h3 className="text-xl font-bold mb-4">Market Insights</h3>
              <div className="space-y-4">
                {[
                  { 
                    title: "Peak Demand Hours", 
                    description: "6-9 PM shows highest trading activity",
                    trend: "up"
                  },
                  { 
                    title: "Weekend Surplus", 
                    description: "Lower consumption on weekends creates opportunities",
                    trend: "neutral"
                  },
                  { 
                    title: "Solar Production", 
                    description: "Clear weather forecasted, expect price decrease",
                    trend: "down"
                  },
                  { 
                    title: "Network Activity", 
                    description: "45% increase in active traders this week",
                    trend: "up"
                  }
                ].map((insight, idx) => (
                  <div key={idx} className="p-4 bg-background/50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold">{insight.title}</h4>
                      <span className={`text-xs px-2 py-1 rounded ${
                        insight.trend === 'up' ? 'bg-accent/20 text-accent' :
                        insight.trend === 'down' ? 'bg-destructive/20 text-destructive' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {insight.trend}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{insight.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Sidebar />
    </div>
  );
};

export default MarketAnalysis;
