import React, { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface HintButtonProps {
  hint: string;
  hintUsed: boolean;
  onHintUsed: () => void;
}

const HintButton: React.FC<HintButtonProps> = ({ hint, hintUsed, onHintUsed }) => {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    if (!hintUsed) {
      onHintUsed();
    }
    setOpen(true);
  };

  return (
    <>
      <button
        onClick={handleClick}
        className={`
          flex items-center gap-2 px-3 py-2 rounded border font-exo text-sm
          transition-all duration-200
          ${hintUsed
            ? 'border-space-amber/50 text-space-amber/70 bg-space-amber/5 cursor-pointer'
            : 'border-space-amber text-space-amber bg-space-amber/10 hover:bg-space-amber/20 shadow-glow-amber cursor-pointer'
          }
        `}
        title={hintUsed ? 'View hint (already used)' : 'Use hint (-50% bonus)'}
      >
        <Lightbulb className="w-4 h-4" fill={hintUsed ? 'none' : 'currentColor'} />
        <span>{hintUsed ? 'Hint Used' : 'Hint'}</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-space-surface border-space-amber/30 max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-orbitron text-space-amber flex items-center gap-2">
              <Lightbulb className="w-5 h-5" fill="currentColor" />
              Hint
            </DialogTitle>
            <DialogDescription className="text-foreground/90 font-exo text-base leading-relaxed pt-2">
              {hint}
            </DialogDescription>
          </DialogHeader>
          {!hintUsed && (
            <p className="text-xs text-muted-foreground font-exo">
              ⚠️ Using a hint reduces your bonus points for this round.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default HintButton;
