import React, { useEffect, useState } from "react";

export const TransactionContext = React.createContext();

export const TransactionsProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    addressTo: "",
    amount: "",
    keyword: "",
    message: "",
  });
  const [currentAccount, setCurrentAccount] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e, name) => {
    setFormData(prev => ({ ...prev, [name]: e.target.value }));
  };

  // Dummy connectWallet for demo
  const connectWallet = () => {
    setCurrentAccount("0xDEMOACCOUNT123");
  };

  return (
    <TransactionContext.Provider
      value={{
        currentAccount,
        formData,
        handleChange,
        connectWallet,
        isLoading,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};
