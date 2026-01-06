import confetti from "canvas-confetti";

interface ConfettiOptions {
  particleCount?: number;
  spread?: number;
  origin?: { x: number; y: number };
}

export const useConfetti = () => {
  const triggerConfetti = (options: ConfettiOptions = {}) => {
    const defaultOptions = {
      particleCount: 50,
      spread: 70,
      origin: { x: 0.5, y: 0.5 },
      ...options,
    };

    confetti(defaultOptions);
  };

  return { triggerConfetti };
};
