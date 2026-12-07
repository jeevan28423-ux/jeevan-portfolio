const glowClasses =
  'absolute size-[800px] rounded-full opacity-[0.15] dark:opacity-[0.13] will-change-transform bg-[image:radial-gradient(circle_closest-side,var(--glow)_0%,color-mix(in_srgb,var(--glow)_55%,transparent)_35%,color-mix(in_srgb,var(--glow)_18%,transparent)_65%,transparent_100%)] motion-reduce:animate-none motion-reduce:will-change-auto';

function AmbientBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden"
      aria-hidden="true"
    >
      <div
        className={`${glowClasses} top-[-340px] left-[-310px] [--glow:#c76b3b] animate-ambient-one`}
      />

      <div
        className={`${glowClasses} top-[calc(35%_-_160px)] right-[-360px] [--glow:#9274db] animate-ambient-two`}
      />

      <div
        className={`${glowClasses} bottom-[-360px] left-[calc(30%_-_160px)] [--glow:#d98255] animate-ambient-three`}
      />
    </div>
  );
}

export default AmbientBackground;