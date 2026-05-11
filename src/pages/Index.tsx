import { useState, useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import BackgroundEffects from "@/components/BackgroundEffects";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import VoiceToggle from "@/components/VoiceToggle";
import SoundwaveAnimation from "@/components/SoundwaveAnimation";
import heisenbergLogo from "@/assets/heisenberg-logo.png";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const Index = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [mode, setMode] = useState<'heisenberg' | 'jesse'>('heisenberg');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Add greeting message on load
    const greeting = mode === 'heisenberg' 
      ? "I am Heisenberg's AI. State your question precisely."
      : "Yo! You've reached Heisenberg's AI. Let's cook up some answers.";
    
    setMessages([{ role: 'assistant', content: greeting }]);
  }, [mode]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (content: string, files?: File[]) => {
    if (!content.trim() && !files?.length) return;

    const userMessage: Message = {
      role: 'user',
      content: content || `[${files?.length} file(s) attached]`
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          mode,
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Failed to get response");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = "";

      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') continue;

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                assistantMessage += content;
                setMessages(prev => {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = {
                    role: 'assistant',
                    content: assistantMessage
                  };
                  return newMessages;
                });
              }
            } catch (e) {
              // Ignore parsing errors for incomplete chunks
            }
          }
        }
      }
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Error",
        description: "Failed to get response. Please try again.",
        variant: "destructive",
      });
      // Remove the empty assistant message
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  const handleReadAloud = (text: string) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Try to set voice characteristics
      utterance.rate = mode === 'heisenberg' ? 0.9 : 1.1;
      utterance.pitch = mode === 'heisenberg' ? 0.8 : 1.2;
      utterance.volume = 1;
      
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
    } else {
      toast({
        title: "Not supported",
        description: "Text-to-speech is not supported in your browser.",
        variant: "destructive",
      });
    }
  };

  const toggleMode = () => {
    setMode(prev => prev === 'heisenberg' ? 'jesse' : 'heisenberg');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <BackgroundEffects />
      
      {/* Header */}
      <header className="relative z-10 border-b border-primary/20 glass-effect">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={heisenbergLogo} alt="Heisenberg's AI" className="w-12 h-12 box-glow-intense" />
            <div>
              <h1 className="text-2xl font-bold text-primary text-glow">Heisenberg's AI</h1>
              <p className="text-xs text-muted-foreground terminal-text">Breaking Bad Chemistry Lab Console</p>
            </div>
          </div>
          
          <VoiceToggle mode={mode} onToggle={toggleMode} />
        </div>
      </header>

      {/* Chat Area */}
      <main className="relative z-10 container mx-auto px-4 py-6 max-w-4xl">
        <div className="glass-effect rounded-lg border border-primary/20 p-6 mb-6 min-h-[60vh] max-h-[60vh] overflow-y-auto">
          {messages.map((message, index) => (
            <ChatMessage
              key={index}
              message={message}
              onReadAloud={message.role === 'assistant' ? handleReadAloud : undefined}
            />
          ))}
          
          {isLoading && (
            <div className="flex justify-start mb-4">
              <div className="bg-primary/10 glass-effect border border-primary/30 px-4 py-3 rounded-lg">
                <SoundwaveAnimation />
              </div>
            </div>
          )}
          
          {isSpeaking && (
            <div className="flex justify-center mb-4">
              <div className="bg-primary/20 glass-effect border border-primary/40 px-6 py-2 rounded-full">
                <SoundwaveAnimation />
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-4 text-xs text-muted-foreground terminal-text">
        <p>Chemistry Lab Console v2.5 • Powered by Heisenberg Technologies</p>
      </footer>
    </div>
  );
};

export default Index;
