
import { PlayCircle } from 'lucide-react'

function LessonVideoPlayer({ lesson }) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-white">
      <div className="aspect-video bg-slate-950">
        {lesson.videoUrl ? (
          <video
            key={lesson.id}
            className="h-full w-full"
            src={lesson.videoUrl}
            controls
            controlsList="nodownload"
            playsInline
            preload="metadata"
            aria-label={`Video lesson: ${lesson.title}`}
          >
            Your browser does not support HTML video.
          </video>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-white">
            <PlayCircle size={56} strokeWidth={1.3} />
            <p className="text-sm text-slate-300">
              Video is not available yet.
            </p>
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
          Now Playing
        </p>

        <h2 className="mt-2 text-lg font-bold text-heading sm:text-xl">
          {lesson.title}
        </h2>

        <p className="mt-2 text-sm text-muted">
          Watch this lesson and follow along with the course curriculum.
        </p>
      </div>
    </section>
  )
}

export default LessonVideoPlayer
