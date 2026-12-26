export function BrandMark({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={`wordmark${footer ? " footer-wordmark" : ""}`}
      href="#home"
      aria-label="Laptop Guru home"
    >
      <span className="wordmark-icon" aria-hidden="true">
        LG
      </span>
      <span>
        LAPTOP <b>GURU</b>
        <small>REPAIR CENTRE · PATNA</small>
      </span>
    </a>
  );
}
