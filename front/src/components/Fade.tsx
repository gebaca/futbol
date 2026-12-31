/** Text that fades in when it changes. Only the text is replaced, so focus and live regions stay put. */
export function Fade({ children }: { children: string }) {
  return <span key={children} className="ac-fade">{children}</span>;
}
