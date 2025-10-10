import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Zap, ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Marketplace = () => {
  const { toast } = useToast();
  const [listAmount, setListAmount] = useState("");
  const [listPrice, setListPrice] = useState("");

  // ✅ Move listings to state so it can be updated dynamically
  const [listings, setListings] = useState([
    { id: 1, seller: "SolarFarm A", amount: 15.5, price: 1.62, rating: 4.8 },
    { id: 2, seller: "EcoPanel Pro", amount: 8.2, price: 1.58, rating: 4.9 },
    { id: 3, seller: "GreenEnergy Co", amount: 22.1, price: 1.65, rating: 4.7 },
    { id: 4, seller: "SunPower Max", amount: 12.8, price: 1.6, rating: 4.8 },
  ]);

  // ✅ Handle adding new listing
  const handleList = () => {
    if (!listAmount || !listPrice) {
      toast({
        title: "Missing details",
        description: "Please enter both amount and price to list energy.",
        variant: "destructive",
      });
      return;
    }

    const newListing = {
      id: listings.length + 1,
      seller: "You", // 👈 Your own listing
      amount: parseFloat(listAmount),
      price: parseFloat(listPrice),
      rating: 5.0, // default rating for your listing
    };

    // ✅ Add new listing at the top of the list
    setListings([newListing, ...listings]);

    toast({
      title: "Energy listed successfully",
      description: `${listAmount} kWh listed at $${listPrice}/kWh`,
    });

    // Reset input fields
    setListAmount("");
    setListPrice("");
  };

  const handleBuy = (listing: (typeof listings)[0]) => {
    toast({
      title: "Purchase initiated",
      description: `Buying ${listing.amount} kWh from ${listing.seller}`,
    });
  };

  return (
    <div className="min-h-screen gradient-cosmic">
      <div className="mr-64 p-8">
        <div className="max-w-7xl mx-auto">
          <header className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Energy Marketplace</h1>
            <p className="text-muted-foreground">
              Trade excess electricity with other users
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Left Panel - List Energy */}
            <Card className="md:col-span-1 p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-accent" />
                List Your Energy
              </h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="amount">Amount (kWh)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.0"
                    value={listAmount}
                    onChange={(e) => setListAmount(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="price">Price per kWh ($)</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={listPrice}
                    onChange={(e) => setListPrice(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <Button onClick={handleList} className="w-full">
                  List Energy
                </Button>
              </div>
            </Card>

            {/* Right Panel - Available Listings */}
            <Card
              className="md:col-span-2 p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up"
              style={{ animationDelay: "0.1s" }}
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-primary" />
                Available Listings
              </h3>
              <div className="space-y-3">
                {listings.map((listing, idx) => (
                  <div
                    key={listing.id}
                    className="flex items-center justify-between p-4 bg-background/50 rounded-lg hover:bg-background/70 transition-colors"
                    style={{ animationDelay: `${0.2 + idx * 0.1}s` }}
                  >
                    <div className="flex-1">
                      <p className="font-bold">{listing.seller}</p>
                      <p className="text-sm text-muted-foreground">
                        {listing.amount} kWh • Rating: {listing.rating}/5.0
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">
                          ${listing.price}
                        </p>
                        <p className="text-xs text-muted-foreground">per kWh</p>
                      </div>
                      <Button onClick={() => handleBuy(listing)} size="sm">
                        Buy
                      </Button>
                    </div>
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

export default Marketplace;
