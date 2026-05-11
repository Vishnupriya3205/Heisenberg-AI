import { useState } from "react";
import { Send, Paperclip } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface ChatInputProps {
  onSendMessage: (message: string, files?: File[]) => void;
  isLoading: boolean;
}

const ChatInput = ({ onSendMessage, isLoading }: ChatInputProps) => {
  const [input, setInput] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!input.trim() && files.length === 0) return;
    
    onSendMessage(input, files);
    setInput("");
    setFiles([]);
    
    // Play terminal sound
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBCyBzvLZiTYIFmm98OSlTQ0qQJrb88p2KgchbM3y2I4+ChxnuPD7pFFDEFKu5OylTA0APZzd89qGNAoXacLz6J9MEQxPquTz0HkpBSt+z/Hel0AIFGe87+qoURMMUbDm87BlHwU3k9vy1IErCCR1xfDbjDwKHGe68PukUUMQUq7k7KVMDQcfl9ry0ncoBSt+z/Hel0AIFGe87+qoURMMUbDm87BlHwU3k9vy1IErCCR1xfDbjDwKHGe68PukUUMQUq7k7KVMDQcfl9ry0ncoBSt+z/Hel0AIFGe87+qoURMMUbDm87BlHwU3k9vy1IErCCR1xfDbjDwKHGe68PukUUMQUq7k7KVMDQcfl9ry0ncoBSt+z/Hel0AIFGe87+qoURMMUbDm87BlHwU3k9vy1IErCCR1xfDbjDwKHGe68PukUUMQUq7k7KVMDQcfl9ry0ncoBSt+z/Hel0AIFGe87+qoURMMUbDm87BlHwU3k9vy');
    audio.play().catch(() => {});
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      if (selectedFiles.length + files.length > 10) {
        toast({
          title: "Too many files",
          description: "Maximum 10 files allowed",
          variant: "destructive",
        });
        return;
      }
      setFiles([...files, ...selectedFiles]);
    }
  };

  return (
    <div className="glass-effect rounded-lg p-4 border border-primary/30 box-glow">
      {files.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {files.map((file, i) => (
            <div key={i} className="px-3 py-1 bg-primary/20 rounded text-xs text-primary border border-primary/30">
              {file.name}
              <button
                onClick={() => setFiles(files.filter((_, idx) => idx !== i))}
                className="ml-2 text-destructive hover:text-destructive/80"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
      
      <div className="flex gap-2 items-end">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
          placeholder="Type your message..."
          className="min-h-[60px] bg-input/50 border-border text-foreground placeholder:text-muted-foreground resize-none terminal-text"
          disabled={isLoading}
        />
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            className="glass-effect border-primary/30 hover:border-primary/50 hover:bg-primary/10"
            onClick={() => document.getElementById('file-upload')?.click()}
            disabled={isLoading}
          >
            <Paperclip className="w-4 h-4 text-primary" />
          </Button>
          
          <Button
            onClick={handleSubmit}
            disabled={isLoading || (!input.trim() && files.length === 0)}
            className="bg-gradient-primary text-primary-foreground hover:opacity-90 box-glow"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <input
        id="file-upload"
        type="file"
        multiple
        className="hidden"
        onChange={handleFileSelect}
        accept="image/*,.pdf,.doc,.docx,.txt"
      />
    </div>
  );
};

export default ChatInput;
