import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Gavel, Timer } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Bidding = () => {
  const { toast } = useToast();
  const [bidAmount, setBidAmount] = useState("");

  const auctions = [
    { id: 1, seller: "MegaSolar Inc", amount: 50.0, currentBid: 78.50, timeLeft: "2h 15m", bids: 12 },
    { id: 2, seller: "CleanEnergy Pro", amount: 35.2, currentBid: 54.20, timeLeft: "45m", bids: 8 },
    { id: 3, seller: "SolarMax Corp", amount: 28.5, currentBid: 43.80, timeLeft: "1h 30m", bids: 15 },
  ];

  const handleBid = (auction: typeof auctions[0]) => {
    toast({
      title: "Bid placed successfully",
      description: `Bid $${bidAmount} on ${auction.amount} kWh from ${auction.seller}`,
    });
    setBidAmount("");
  };

  return (
    <div className="min-h-screen gradient-cosmic">
      <div className="mr-64 p-8">
        <div className="max-w-7xl mx-auto">
          <header className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Energy Auctions</h1>
            <p className="text-muted-foreground">Bid on bulk energy listings</p>
          </header>

          <div className="space-y-6">
            {auctions.map((auction, idx) => (
              <Card
                key={auction.id}
                className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up hover:scale-[1.02] transition-transform duration-300"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                      <Gavel className="h-6 w-6 text-primary" />
                      {auction.seller}
                    </h3>
                    <p className="text-muted-foreground">
                      {auction.amount} kWh available • {auction.bids} bids
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-accent mb-2">
                      <Timer className="h-5 w-5" />
                      <span className="font-bold">{auction.timeLeft}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Time remaining</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Current Highest Bid</p>
                    <p className="text-3xl font-bold text-primary">${auction.currentBid}</p>
                  </div>
                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <Label htmlFor={`bid-${auction.id}`}>Your Bid ($)</Label>
                      <Input
                        id={`bid-${auction.id}`}
                        type="number"
                        step="0.01"
                        placeholder={`>${auction.currentBid}`}
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <Button onClick={() => handleBid(auction)} className="mb-0.5">
                      Place Bid
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <Sidebar />
    </div>
  );
};

export default Bidding;
