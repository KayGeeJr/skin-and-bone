import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function zeroPad(n: number) {
  return String(n).padStart(2, "0");
}

// GSAP-free scramble: randomise → settle
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
export function scramble(
  el: HTMLElement,
  text: string,
  duration = 600,
  onDone?: () => void
) {
  const frames = Math.round(duration / 40);
  let frame = 0;
  const id = setInterval(() => {
    frame++;
    const progress = frame / frames;
    el.textContent = text
      .split("")
      .map((char, i) => {
        if (char === " ") return " ";
        if (i / text.length < progress) return char;
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      })
      .join("");
    if (frame >= frames) {
      clearInterval(id);
      el.textContent = text;
      onDone?.();
    }
  }, 40);
}
