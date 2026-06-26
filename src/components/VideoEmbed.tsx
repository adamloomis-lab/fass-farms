// Lazy-ish YouTube embed in a 16:9 frame. Uses youtube-nocookie for privacy.
export default function VideoEmbed({
  id,
  title,
  className = '',
}: {
  readonly id: string
  readonly title: string
  readonly className?: string
}) {
  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-lg border border-outline bg-ink shadow-[0_30px_70px_-30px_rgba(34,31,24,0.6)] ${className}`}
    >
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`}
        title={title}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  )
}
