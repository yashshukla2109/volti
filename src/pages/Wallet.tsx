import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";

const Wallet = () => {
  const transactions = [
    { id: 1, type: "sale", amount: 8.40, energy: 5.2, date: "2024-01-15 14:32", status: "completed" },
    { id: 2, type: "purchase", amount: 3.20, energy: 2.1, date: "2024-01-14 09:15", status: "completed" },
    { id: 3, type: "sale", amount: 14.10, energy: 8.7, date: "2024-01-14 16:45", status: "completed" },
    { id: 4, type: "purchase", amount: 5.60, energy: 3.5, date: "2024-01-13 11:20", status: "completed" },
    { id: 5, type: "sale", amount: 11.25, energy: 7.2, date: "2024-01-13 15:10", status: "pending" },
  ];

  const balance = 248.75;

  return (
    <div className="min-h-screen gradient-cosmic">
      <div className="mr-64 p-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Wallet</h1>
            <p className="text-muted-foreground">Transaction history and balance</p>
          </header>

          <Card className="p-8 bg-gradient-aurora backdrop-blur-sm border-border card-shadow mb-8 animate-slide-up">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/80 mb-2">Current Balance</p>
                <p className="text-5xl font-bold text-white">${balance.toFixed(2)}</p>
              </div>
              <WalletIcon className="h-16 w-16 text-white/80" />
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <h3 className="text-xl font-bold mb-6">Transaction History</h3>
            <div className="space-y-3">
              {transactions.map((tx, idx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-4 bg-background/50 rounded-lg hover:bg-background/70 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-full ${
                      tx.type === "sale" 
                        ? "bg-accent/20 text-accent" 
                        : "bg-primary/20 text-primary"
                    }`}>
                      {tx.type === "sale" ? (
                        <ArrowUpRight className="h-5 w-5" />
                      ) : (
                        <ArrowDownRight className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <p className="font-bold capitalize">
                        {tx.type === "sale" ? "Energy Sold" : "Energy Purchased"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {tx.energy} kWh • {tx.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xl font-bold ${
                      tx.type === "sale" ? "text-accent" : "text-primary"
                    }`}>
                      {tx.type === "sale" ? "+" : "-"}${tx.amount.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      {tx.status === "pending" ? (
                        <>
                          <Clock className="h-3 w-3" />
                          Pending
                        </>
                      ) : (
                        "Completed"
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
      <Sidebar />
    </div>
  );
};

export default Wallet;
