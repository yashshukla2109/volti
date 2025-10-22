import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";
import { TransactionsProvider } from "@/context/TransactionContext";
import { Navbar, Welcome, Footer, Services, Transactions } from "@/components";



const Wallet = () => {
  return (
    <TransactionsProvider>
      <div className="flex min-h-screen">
        {/* Main Content */}
        <div className="flex-1 gradient-bg-welcome p-6 overflow-y-auto">
          <Welcome />
        
        </div>

        {/* Sidebar (fixed on right side) */}
        <Sidebar />
      </div>
    </TransactionsProvider>
  );
};



export default Wallet;






