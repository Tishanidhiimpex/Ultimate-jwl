// Soft gold light that follows the cursor.
// Put onMouseMove={trackSpot} on a container, and spotlight() as the background of it (or of an
// absolutely positioned child: the --mx / --my variables are inherited).
export const trackSpot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export const spotlight = (alpha = 0.1, size = 420) =>
  `radial-gradient(${size}px circle at var(--mx, 50%) var(--my, 30%), rgba(230,207,156,${alpha}), transparent 65%)`;
