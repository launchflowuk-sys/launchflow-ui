/** A film-grain overlay that stops flat colours and gradients looking plastic. Pure CSS. */
export function Grain({ opacity = 0.12 }: { opacity?: number }) {
  return <div className="lf-grain" style={{ opacity }} aria-hidden="true" />;
}
