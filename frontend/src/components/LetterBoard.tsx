import React from 'react';

interface LetterBoardProps {
  guessedLetters: Set<string>;
  correctLetters: Set<string>;
  onLetterClick: (letter: string) => void;
  disabled: boolean;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const LetterBoard: React.FC<LetterBoardProps> = ({
  guessedLetters,
  correctLetters,
  onLetterClick,
  disabled,
}) => {
  return (
    <div className="flex flex-wrap justify-center gap-1.5 md:gap-2 max-w-sm md:max-w-md mx-auto">
      {ALPHABET.map(letter => {
        const isGuessed = guessedLetters.has(letter);
        const isCorrect = correctLetters.has(letter);
        const isWrong = isGuessed && !isCorrect;

        return (
          <button
            key={letter}
            onClick={() => !isGuessed && !disabled && onLetterClick(letter)}
            disabled={isGuessed || disabled}
            className={`
              w-9 h-9 md:w-10 md:h-10 rounded font-orbitron font-bold text-sm md:text-base
              transition-all duration-200 border
              ${isCorrect
                ? 'bg-space-cyan/20 border-space-cyan text-space-cyan cursor-not-allowed opacity-70'
                : isWrong
                  ? 'bg-space-red/20 border-space-red text-space-red cursor-not-allowed opacity-50'
                  : disabled
                    ? 'bg-space-surface border-border text-muted-foreground cursor-not-allowed opacity-40'
                    : 'bg-space-surface border-border text-foreground hover:border-space-cyan hover:text-space-cyan hover:bg-space-cyan/10 hover:shadow-glow-cyan active:scale-95 cursor-pointer'
              }
            `}
            aria-label={`Guess letter ${letter}`}
          >
            {letter}
          </button>
        );
      })}
    </div>
  );
};

export default LetterBoard;
