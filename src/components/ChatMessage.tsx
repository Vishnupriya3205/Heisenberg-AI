import { Volume2 } from "lucide-react";
import { Button } from "./ui/button";

interface ChatMessageProps {
  message: {
    role: 'user' | 'assistant';
    content: string;
  };
  onReadAloud?: (text: string) => void;
}

const ChatMessage = ({ message, onReadAloud }: ChatMessageProps) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-fade-in`}>
      <div className={`max-w-[80%] ${isUser ? 'order-1' : 'order-2'}`}>
        <div
          className={`
            px-4 py-3 rounded-lg terminal-text
            ${isUser 
              ? 'bg-card glass-effect border border-border text-card-foreground' 
              : 'bg-primary/10 glass-effect border border-primary/30 text-foreground'
            }
          `}
        >
          <p className="text-sm leading-relaxed">{message.content}</p>
        </div>
        
        {!isUser && onReadAloud && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onReadAloud(message.content)}
            className="mt-2 text-primary hover:text-primary-glow hover:bg-primary/10"
          >
            <Volume2 className="w-4 h-4 mr-1" />
            <span className="text-xs">Read Aloud</span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
