import { useState, useRef, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, Bot, User, Loader2, Zap, Mail } from "lucide-react"; // Import Zap and Mail
import { GoogleGenAI } from "@google/genai";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // Import Link for Contact Us button

// ⚠ WARNING: Directly embedding the API key in client-side code is a MAJOR SECURITY RISK.
// This key will be visible to anyone inspecting your source code.
const GEMINI_API_KEY = "AIzaSyC-vg0nYAo0ybb5jHLxXJTmDLkCfcKMv24"; 

// Initialize the GoogleGenAI instance
if (!GEMINI_API_KEY) {
    console.error("FATAL: GEMINI_API_KEY is missing!");
}
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
const model = "gemini-2.5-flash"; // A fast and capable model for chat

// --- Type Definitions ---
interface Message {
  id: number;
  role: "user" | "model";
  text: string;
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: "model",
    text: "Hello! I'm the VoltChain Chatbot. I can help you with questions about your solar generation, consumption, market data, and more.",
  },
];

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to the latest message whenever messages update
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading || !GEMINI_API_KEY) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

      const chat = ai.chats.create({
        model,
        history,
      });

      const result = await chat.sendMessage({
        message: userMessage.text,
      });

      const modelResponse: Message = {
        id: Date.now() + 1,
        role: "model",
        text: result.text,
      };

      setMessages((prev) => [...prev, modelResponse]);
    } catch (error) {
      console.error("Gemini API Error:", error);
      const errorMessage: Message = {
        id: Date.now() + 1,
        role: "model",
        text: "Sorry, I ran into an issue communicating with the AI. Please check your network connection or console for errors.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  // --- Message Bubble Component ---
  const MessageBubble = ({ message }: { message: Message }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex mb-4 ${
        message.role === "user" ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex max-w-lg p-3 rounded-xl shadow-lg ${
          message.role === "user"
            ? "bg-primary text-primary-foreground rounded-br-none"
            : "bg-background rounded-bl-none border border-border"
        }`}
      >
        <div className="mr-3 mt-1">
          {message.role === "user" ? (
            <User className="h-5 w-5" />
          ) : (
            <Bot className="h-5 w-5 text-accent" />
          )}
        </div>
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen gradient-cosmic">
      <div className="mr-64 p-8">
        <div className="max-w-4xl mx-auto h-[calc(100vh-64px)] flex flex-col">
          <header className="mb-4 animate-fade-in flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center">
                {/* Updated Title and Logo */}
                <Zap className="h-8 w-8 mr-3 text-primary animate-pulse-glow" /> 
                VoltChain Chatbot
              </h1>
              <p className="text-muted-foreground">
                Ask me anything about your energy data or the marketplace.
              </p>
            </div>
            {/* Contact Us Section */}
            <Link to="/contact-us"> 
                <Button variant="secondary" className="gap-2">
                    <Mail className="h-4 w-4" />
                    Contact Us
                </Button>
            </Link>
          </header>

          <Card className="flex-grow p-6 bg-card/50 backdrop-blur-sm border-border card-shadow flex flex-col overflow-hidden">
            {/* Chat Messages Area */}
            <div className="flex-grow overflow-y-auto mb-4 pr-4 custom-scrollbar">
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
              {isLoading && (
                <div className="flex justify-start mb-4">
                  <div className="flex max-w-lg p-3 rounded-xl shadow-lg bg-background rounded-bl-none border border-border">
                    <div className="mr-3 mt-1">
                      <Loader2 className="h-5 w-5 text-accent animate-spin" />
                    </div>
                    <p>AI is thinking...</p>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="flex space-x-2">
              <Input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message here..."
                className="flex-grow"
                disabled={isLoading}
              />
              <Button onClick={handleSendMessage} disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </Button>
            </div>
          </Card>
        </div>
      </div>
      <Sidebar /> 
    </div>
  );
};

export default Chatbot;