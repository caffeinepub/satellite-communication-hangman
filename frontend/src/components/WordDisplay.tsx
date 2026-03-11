import React, { useEffect, useRef } from 'react';

interface WordDisplayProps {
  word: string;
  guessedLetters: Set<string>;
  revealed: boolean;
}

const WordDisplay: React.FC<WordDisplayProps> = ({ word, guessedLetters, revealed }) => {
  const prevGuessedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    prevGuessedRef.current = new Set(guessedLetters);
  });

  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-3 my-4">
      {word.split('').map((letter, index) => {
        const isRevealed = guessedLetters.has(letter) || revealed;
        const isNewlyRevealed = isRevealed && !prevGuessedRef.current.has(letter) && !revealed;

        return (
          <div
            key={index}
            className="flex flex-col items-center"
          >
            <span
              className={`
                font-orbitron font-bold text-xl md:text-2xl lg:text-3xl
                min-w-[28px] md:min-w-[34px] text-center
                transition-all duration-300
                ${isRevealed
                  ? revealed && !guessedLetters.has(letter)
                    ? 'text-space-red animate-letter-reveal'
                    : 'text-space-cyan text-glow-cyan animate-letter-reveal'
                  : 'text-transparent'
                }
                ${isNewlyRevealed ? 'animate-letter-reveal' : ''}
              `}
              style={{
                animationDelay: isNewlyRevealed ? '0ms' : '0ms',
              }}
            >
              {isRevealed ? letter : '\u00A0'}
            </span>
            <div
              className={`
                h-0.5 mt-1 rounded-full transition-all duration-300
                ${isRevealed
                  ? revealed && !guessedLetters.has(letter)
                    ? 'bg-space-red w-full'
                    : 'bg-space-cyan w-full'
                  : 'bg-muted w-full'
                }
              `}
              style={{ minWidth: '28px', width: '100%' }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default WordDisplay;
