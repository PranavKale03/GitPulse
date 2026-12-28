/** A G drawn as one branch that ends in a commit. Same geometry as app/icon.svg and public/brand. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M51 19 41 9H23L9 23v18l14 14h18l14-14v-9H43"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="33" cy="32" r="7" stroke="var(--line)" strokeWidth="7" />
    </svg>
  );
}
