// free signals: https://194-242-56-10.sslip.io/m/gh
export function cn(...classes: (string | undefined | null | false | 0)[]) {
  return classes.filter(Boolean).join(" ");
}
