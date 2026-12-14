import { ElementType, ReactNode } from "react";
import { trackPointer } from "./lib";

type Props = { children: ReactNode; as?: ElementType; className?: string };

/** A section whose background is lit by the pointer. Best on dark surfaces. Colour: --lf-spot. */
export function Spotlight({ children, as: Tag = "div", className = "" }: Props) {
  return (
    <Tag className={`lf-spot ${className}`} onPointerMove={trackPointer}>
      {children}
    </Tag>
  );
}
