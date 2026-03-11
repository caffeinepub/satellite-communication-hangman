import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Trophy } from 'lucide-react';

interface NamePromptProps {
  open: boolean;
  score: number;
  streak: number;
  wordsCompleted: number;
  onSubmit: (name: string) => void;
  onSkip: () => void;
}

const NamePrompt: React.FC<NamePromptProps> = ({
  open,
  score,
  streak,
  wordsCompleted,
  onSubmit,
  onSkip,
}) => {
  const [name, setName] = useState('');

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (trimmed) {
      onSubmit(trimmed);
      setName('');
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="bg-space-surface border-space-amber/30 max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-orbitron text-space-amber flex items-center gap-2">
            <Trophy className="w-5 h-5" fill="currentColor" />
            Save Your Score
          </DialogTitle>
          <DialogDescription className="font-exo text-foreground/80">
            You scored <span className="text-space-amber font-bold">{score.toLocaleString()} points</span> with a streak of <span className="text-space-red font-bold">{streak}</span> and completed <span className="text-space-cyan font-bold">{wordsCompleted}</span> words!
          </DialogDescription>
        </DialogHeader>
        <div className="py-2">
          <Input
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            placeholder="Enter your name..."
            maxLength={20}
            className="bg-space-surface-2 border-border font-exo"
            autoFocus
          />
        </div>
        <DialogFooter className="gap-2">
          <button
            onClick={onSkip}
            className="px-4 py-2 rounded border border-border text-muted-foreground hover:text-foreground font-exo text-sm transition-colors"
          >
            Skip
          </button>
          <button
            onClick={handleSubmit}
            disabled={!name.trim()}
            className="px-4 py-2 rounded border-2 border-space-amber text-space-amber bg-space-amber/10 hover:bg-space-amber/20 font-orbitron text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-glow-amber"
          >
            Save Score
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default NamePrompt;
