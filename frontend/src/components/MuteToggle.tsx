import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getMuted, setMuted } from '@/utils/audioFeedback';

const MuteToggle: React.FC = () => {
  const [muted, setMutedState] = useState(getMuted);

  const toggle = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
  };

  return (
    <button
      onClick={toggle}
      className="p-2 rounded border border-border text-muted-foreground hover:text-foreground hover:border-space-cyan/50 transition-all duration-200"
      title={muted ? 'Unmute' : 'Mute'}
      aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
    >
      {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
    </button>
  );
};

export default MuteToggle;
