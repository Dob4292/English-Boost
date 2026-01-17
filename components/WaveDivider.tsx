export default function WaveDivider({ flip }: { flip?: boolean }) {
  return (
    <div className={flip ? "-scale-y-100" : ""} aria-hidden="true">
      <svg viewBox="0 0 1440 120" className="w-full h-[80px] md:h-[110px] text-ocean-100">
        <path
          fill="currentColor"
          d="M0,64L60,69.3C120,75,240,85,360,85.3C480,85,600,75,720,80C840,85,960,107,1080,112C1200,117,1320,107,1380,101.3L1440,96L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
        />
      </svg>
    </div>
  );
}
