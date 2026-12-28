export type ColorName = "cyan" | "yellow" | "green" | "red";

const RESET = "\x1b[0m";

export function colorize(text: string, color: ColorName): string {
  const code = Bun.color(color, "ansi");
  return code ? `${code}${text}${RESET}` : text;
}

export const menu = (text: string): string => colorize(text, "cyan");
export const temperature = (text: string): string => colorize(text, "yellow");
export const success = (text: string): string => colorize(text, "green");
export const error = (text: string): string => colorize(text, "red");
