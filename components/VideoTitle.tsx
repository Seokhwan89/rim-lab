/** Video caption that opens the video on YouTube in a new tab (the thumbnail above plays it in place). */
export default function VideoTitle({ id, title, className = '' }: { id: string; title: string; className?: string }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${id}`}
      target="_blank"
      rel="noopener noreferrer"
      title="Watch on YouTube"
      className={`group/yt font-medium leading-snug text-rim-text transition-colors hover:text-rim-cyan ${className}`}
    >
      {title}
      <svg
        className="ml-1 inline-block align-[-1px] opacity-50 transition-opacity group-hover/yt:opacity-100"
        width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden
      >
        <path d="M14 4h6v6" /><path d="M20 4l-9 9" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
      </svg>
      <span className="sr-only"> (opens YouTube in a new tab)</span>
    </a>
  );
}
