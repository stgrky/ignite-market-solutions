/**
 * Whisper-fine paper grain across the whole viewport.
 *
 * A small tile the browser draws once and repeats. It used to be a live SVG
 * filter the size of the screen, blended over the page, which had to be
 * recalculated as the page moved underneath it.
 */
const tile = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .17  0 0 0 0 .17  0 0 0 0 .17  0 0 0 .5 0'/></filter><rect width='240' height='240' filter='url(#n)'/></svg>`,
)}")`;

export function GrainOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] opacity-[0.05]"
      style={{ backgroundImage: tile }}
    />
  );
}
