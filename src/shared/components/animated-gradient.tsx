/** The soft lights of the gradient. Their colours and pace are in glow.css. */
const lights = ["navy", "sky", "left", "blue", "teal", "orange"];

/** The moving background of every page header. Fills its positioned parent. */
export function AnimatedGradient() {
  return (
    <div className="glow" aria-hidden="true">
      {lights.map((light) => (
        <i key={light} className={light} />
      ))}
    </div>
  );
}
