import { Link } from 'react-router-dom'
import {
  Award,
  Bell,
  BookOpen,
  CalendarClock,
  CheckCheck,
  CircleDot,
  FileQuestion,
  Megaphone,
  MessageSquare,
  CreditCard,
  UserRound,
  Trash2,
} from 'lucide-react'

const notificationTypes = {
  course: {
    icon: BookOpen,
    iconStyle: 'bg-blue-50 text-blue-600',
    label: 'Course Update',
  },
  quiz: {
    icon: FileQuestion,
    iconStyle: 'bg-violet-50 text-violet-600',
    label: 'Quiz Update',
  },
  certificate: {
    icon: Award,
    iconStyle: 'bg-amber-50 text-amber-600',
    label: 'Certificate',
  },
  announcement: {
    icon: Megaphone,
    iconStyle: 'bg-indigo-50 text-indigo-600',
    label: 'Announcement',
  },
  reminder: {
    icon: CalendarClock,
    iconStyle: 'bg-emerald-50 text-emerald-600',
    label: 'Reminder',
  },
  enrollment: {
    icon: UserRound,
    iconStyle: 'bg-blue-50 text-blue-600',
    label: 'Enrollment',
  },
  review: {
    icon: MessageSquare,
    iconStyle: 'bg-violet-50 text-violet-600',
    label: 'Review',
  },
  payment: {
    icon: CreditCard,
    iconStyle: 'bg-emerald-50 text-emerald-600',
    label: 'Payment',
  },
  user: {
    icon: UserRound,
    iconStyle: 'bg-indigo-50 text-indigo-600',
    label: 'User Update',
  },
}

function NotificationCard({
  notification,
  onMarkAsRead,
  onMarkAsUnread,
  onDelete,
}) {
  const config = notificationTypes[notification.type] || {
    icon: Bell,
    iconStyle: 'bg-slate-100 text-slate-600',
    label: 'Notification',
  }

  const Icon = config.icon

  const formattedDate = new Date(
    notification.date,
  ).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <article
      className={`rounded-2xl border p-4 transition sm:p-5 ${
        notification.isRead
          ? 'border-border bg-white'
          : 'border-brand-100 bg-brand-50/40'
      }`}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${config.iconStyle}`}
        >
          <Icon size={21} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-heading">
              {notification.title}
            </h3>

            {!notification.isRead && (
              <span className="h-2 w-2 rounded-full bg-brand-600" />
            )}
          </div>

          <span className="mt-1 inline-block text-xs font-medium text-brand-600">
            {config.label}
          </span>

          <p className="mt-2 text-sm leading-6 text-body">
            {notification.message}
          </p>

          <p className="mt-3 text-xs text-muted">
            {formattedDate}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {notification.actionLink && (
              <Link
                to={notification.actionLink}
                onClick={() => onMarkAsRead(notification.id)}
                className="inline-flex items-center rounded-lg bg-brand-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand-700"
              >
                {notification.actionLabel || 'View Details'}
              </Link>
            )}

            {notification.isRead ? (
              <button
                type="button"
                onClick={() => onMarkAsUnread(notification.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-body transition hover:text-brand-600"
              >
                <Bell size={15} />
                Mark as unread
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onMarkAsRead(notification.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-body transition hover:text-brand-600"
              >
                <CheckCheck size={15} />
                Mark as read
              </button>
            )}

            <button
              type="button"
              onClick={() => onDelete(notification.id)}
              className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition hover:text-red-600"
              aria-label={`Delete ${notification.title}`}
            >
              <Trash2 size={15} />
              <span className="hidden sm:inline">Delete</span>
            </button>
          </div>
        </div>

        {!notification.isRead && (
          <CircleDot
            size={16}
            className="hidden shrink-0 text-brand-600 sm:block"
          />
        )}
      </div>
    </article>
  )
}

export default NotificationCard