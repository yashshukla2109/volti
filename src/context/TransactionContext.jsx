import React, { useState, createContext } from "react";

export const TransactionContext = createContext({});

export const TransactionsProvider = ({ children }) => {
  const [currentAccount, setCurrentAccount] = useState("");
  const [formData, setFormData] = useState({
    addressTo: "",
    amount: "",
    keyword: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  // Handle input changes
  const handleChange = (e, name) => {
    setFormData(prev => ({ ...prev, [name]: e.target.value }));
  };

  // Connect MetaMask wallet
  const connectWallet = async () => {
    try {
      if (!window.ethereum) return alert("Please install MetaMask!");

      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setCurrentAccount(accounts[0]);
    } catch (err) {
      console.error(err);
    }
  };

  // Send ETH transaction
  const sendTransaction = async () => {
    try {
      if (!window.ethereum) return alert("Please install MetaMask!");
      const { addressTo, amount } = formData;
      if (!addressTo || !amount) return alert("Please fill in all fields");

      const parsedAmount = "0x" + (parseFloat(amount) * 1e18).toString(16); // Convert ETH to wei hex

      const txParams = {
        from: currentAccount,
        to: addressTo,
        value: parsedAmount,
      };

      setIsLoading(true);

      await window.ethereum.request({
        method: "eth_sendTransaction",
        params: [txParams],
      });

      alert("Transaction sent!");
      setIsLoading(false);
    } catch (err) {
      console.error(err);
      alert("Transaction failed!");
      setIsLoading(false);
    }
  };

  return (
    <TransactionContext.Provider
      value={{ currentAccount, connectWallet, formData, handleChange, sendTransaction, isLoading }}
    >
      {children}
    </TransactionContext.Provider>
  );
};
