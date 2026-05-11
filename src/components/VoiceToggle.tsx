import { User, UserCog } from "lucide-react";
import { Button } from "./ui/button";

interface VoiceToggleProps {
  mode: 'heisenberg' | 'jesse';
  onToggle: () => void;
}

const VoiceToggle = ({ mode, onToggle }: VoiceToggleProps) => {
  return (
    <Button
      onClick={onToggle}
      variant="outline"
      size="sm"
      className="glass-effect border-primary/30 hover:border-primary/50 transition-all"
    >
      {mode === 'heisenberg' ? (
        <>
          <UserCog className="w-4 h-4 mr-2 text-primary" />
          <span className="text-xs text-foreground">Heisenberg Mode</span>
        </>
      ) : (
        <>
          <User className="w-4 h-4 mr-2 text-secondary" />
          <span className="text-xs text-foreground">Jesse Mode</span>
        </>
      )}
    </Button>
  );
};

export default VoiceToggle;
