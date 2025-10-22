import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingChatbot = () => {
  return (
    <Button
      size="lg"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-primary shadow-glow-primary hover:shadow-glow-primary hover:scale-110 transition-all animate-breathing"
      onClick={() => {
        // Chatbot functionality would go here
        console.log("Opening chatbot...");
      }}
    >
      <MessageCircle className="w-7 h-7" />
    </Button>
  );
};

export default FloatingChatbot;
