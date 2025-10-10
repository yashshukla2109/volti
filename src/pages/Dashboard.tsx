import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Zap, TrendingUp, TrendingDown, Battery } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from "recharts";
import { motion } from "framer-motion";
import { useState } from "react";

const Dashboard = () => {
  const energyData = {
    generated: 45.8,
    consumed: 28.3,
    remaining: 17.5,
    trend: 12.5,
  };

  // Sample data for 4 users over 7 days
  const users = [
    {
      name: "User A",
      data: [
        { day: "Mon", generated: 42, consumed: 30 },
        { day: "Tue", generated: 50, consumed: 28 },
        { day: "Wed", generated: 48, consumed: 31 },
        { day: "Thu", generated: 53, consumed: 34 },
        { day: "Fri", generated: 46, consumed: 29 },
        { day: "Sat", generated: 55, consumed: 33 },
        { day: "Sun", generated: 49, consumed: 32 },
      ],
    },
    {
      name: "User B",
      data: [
        { day: "Mon", generated: 38, consumed: 27 },
        { day: "Tue", generated: 45, consumed: 26 },
        { day: "Wed", generated: 44, consumed: 28 },
        { day: "Thu", generated: 47, consumed: 30 },
        { day: "Fri", generated: 40, consumed: 25 },
        { day: "Sat", generated: 50, consumed: 29 },
        { day: "Sun", generated: 42, consumed: 28 },
      ],
    },
    {
      name: "User C",
      data: [
        { day: "Mon", generated: 51, consumed: 36 },
        { day: "Tue", generated: 56, consumed: 38 },
        { day: "Wed", generated: 49, consumed: 33 },
        { day: "Thu", generated: 60, consumed: 39 },
        { day: "Fri", generated: 55, consumed: 35 },
        { day: "Sat", generated: 63, consumed: 40 },
        { day: "Sun", generated: 57, consumed: 37 },
      ],
    },
    {
      name: "User D",
      data: [
        { day: "Mon", generated: 30, consumed: 25 },
        { day: "Tue", generated: 32, consumed: 24 },
        { day: "Wed", generated: 35, consumed: 26 },
        { day: "Thu", generated: 37, consumed: 27 },
        { day: "Fri", generated: 34, consumed: 25 },
        { day: "Sat", generated: 38, consumed: 28 },
        { day: "Sun", generated: 36, consumed: 26 },
      ],
    },
  ];

  const [userIndex, setUserIndex] = useState(0);
  const selectedUser = users[userIndex];

  // Calculate surplus energy
  const chartData = selectedUser.data.map((d) => ({
    ...d,
    surplus: d.generated - d.consumed,
  }));

  return (
    <div className="min-h-screen gradient-cosmic">
      <div className="mr-64 p-8">
        <div className="max-w-7xl mx-auto">
          <header className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Energy Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor your solar energy production, consumption, and surplus by user
            </p>
          </header>

          {/* Summary Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow hover:scale-105 transition-transform duration-300 animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">Generated Today</h3>
                <Zap className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold mb-2">{energyData.generated} kWh</p>
              <p className="text-sm text-accent flex items-center gap-1">
                <TrendingUp className="h-4 w-4" /> +{energyData.trend}% from yesterday
              </p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow hover:scale-105 transition-transform duration-300 animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">Consumed Today</h3>
                <TrendingDown className="h-5 w-5 text-destructive" />
              </div>
              <p className="text-3xl font-bold mb-2">{energyData.consumed} kWh</p>
              <p className="text-sm text-muted-foreground">Within expected range</p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow hover:scale-105 transition-transform duration-300 animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">Available to Trade</h3>
                <Battery className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold mb-2">{energyData.remaining} kWh</p>
              <p className="text-sm text-primary">Ready for marketplace</p>
            </Card>
          </div>

          {/* New Energy Graph Section */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">User Energy Overview</h3>
              <div className="flex flex-col items-end">
                <p className="text-sm font-medium mb-1 text-muted-foreground">
                  {selectedUser.name}
                </p>
                <motion.input
                  type="range"
                  min="0"
                  max={users.length - 1}
                  step="1"
                  value={userIndex}
                  onChange={(e) => setUserIndex(Number(e.target.value))}
                  className="w-48 accent-accent cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                />
              </div>
            </div>

            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="generated" stroke="#16a34a" strokeWidth={2} />
                <Line type="monotone" dataKey="consumed" stroke="#dc2626" strokeWidth={2} />
                <Line type="monotone" dataKey="surplus" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
      <Sidebar />
    </div>
  );
};

export default Dashboard;
