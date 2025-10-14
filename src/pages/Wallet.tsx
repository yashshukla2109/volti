import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";
import { TransactionsProvider } from "@/context/TransactionContext";
import { Navbar, Welcome, Footer, Services, Transactions } from "@/components";
const Wallet = () => {
 return (
   <TransactionsProvider>
   <div className="min-h-screen">
    <div className="gradient-bg-welcome">
      <Navbar />
      <Welcome />
    </div>
    <Services />
    <Transactions />
    <Footer />
  </div>
  </TransactionsProvider>
 )
};

export default Wallet;


