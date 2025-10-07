import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Zap, TrendingUp, TrendingDown, Battery } from "lucide-react";

const Dashboard = () => {
  const energyData = {
    generated: 45.8,
    consumed: 28.3,
    remaining: 17.5,
    trend: 12.5,
  };

  return (
    <div className="min-h-screen gradient-cosmic">
      <div className="mr-64 p-8">
        <div className="max-w-7xl mx-auto">
          <header className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Energy Dashboard</h1>
            <p className="text-muted-foreground">Monitor your solar energy production and consumption</p>
          </header>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow hover:scale-105 transition-transform duration-300 animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">Generated Today</h3>
                <Zap className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold mb-2">{energyData.generated} kWh</p>
              <p className="text-sm text-accent flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                +{energyData.trend}% from yesterday
              </p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow hover:scale-105 transition-transform duration-300 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">Consumed Today</h3>
                <TrendingDown className="h-5 w-5 text-destructive" />
              </div>
              <p className="text-3xl font-bold mb-2">{energyData.consumed} kWh</p>
              <p className="text-sm text-muted-foreground">Within expected range</p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow hover:scale-105 transition-transform duration-300 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">Available to Trade</h3>
                <Battery className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold mb-2">{energyData.remaining} kWh</p>
              <p className="text-sm text-primary">Ready for marketplace</p>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <h3 className="text-xl font-bold mb-4">Energy Production</h3>
              <div className="h-64 flex items-end justify-between gap-2">
                {[32, 45, 38, 52, 48, 45, 58].map((height, idx) => (
                  <div key={idx} className="flex-1 bg-accent/20 rounded-t-lg relative group hover:bg-accent/40 transition-colors">
                    <div 
                      className="bg-gradient-energy rounded-t-lg absolute bottom-0 w-full transition-all duration-500"
                      style={{ height: `${height}%` }}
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
              <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {[
                  { action: "Sold 5.2 kWh", time: "2 hours ago", amount: "+$8.40" },
                  { action: "Generated 12.3 kWh", time: "5 hours ago", amount: "" },
                  { action: "Bought 2.1 kWh", time: "Yesterday", amount: "-$3.20" },
                  { action: "Sold 8.7 kWh", time: "Yesterday", amount: "+$14.10" },
                ].map((activity, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                    <div>
                      <p className="font-medium">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </div>
                    {activity.amount && (
                      <span className={`font-bold ${activity.amount.startsWith('+') ? 'text-accent' : 'text-destructive'}`}>
                        {activity.amount}
                      </span>
                    )}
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

export default Dashboard;
