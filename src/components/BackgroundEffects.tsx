import { Atom, TestTube, Droplet, CircleDot } from "lucide-react";

const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Smoke effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-smoke" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-secondary/5 rounded-full blur-3xl animate-smoke" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-smoke" style={{ animationDelay: '4s' }} />
      
      {/* Chemical symbols floating */}
      <div className="absolute top-20 left-10 text-primary/20 animate-chemical">
        <Atom size={40} />
      </div>
      <div className="absolute top-40 right-20 text-secondary/20 animate-chemical" style={{ animationDelay: '3s' }}>
        <Droplet size={35} />
      </div>
      <div className="absolute bottom-32 left-1/3 text-primary/20 animate-chemical" style={{ animationDelay: '6s' }}>
        <TestTube size={38} />
      </div>
      <div className="absolute bottom-20 right-1/4 text-accent/20 animate-chemical" style={{ animationDelay: '9s' }}>
        <CircleDot size={42} />
      </div>
      
      {/* Additional floating symbols */}
      <div className="absolute top-2/3 left-20 text-primary/15 animate-chemical" style={{ animationDelay: '12s' }}>
        <Droplet size={30} />
      </div>
      <div className="absolute top-1/2 right-10 text-secondary/15 animate-chemical" style={{ animationDelay: '8s' }}>
        <Atom size={32} />
      </div>
    </div>
  );
};

export default BackgroundEffects;
