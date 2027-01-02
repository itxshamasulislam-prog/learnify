
import { Link } from 'react-router-dom'
import {
  Bell,
  CheckCheck,
  Trash2,
} from 'lucide-react'

function NotificationDropdown({
  notifications,
  counts,
  onMarkAsRead,
  onMarkAllAsRead,
  onDelete,
  onClose,
  notificationsPath,
}) {
  const recentNotifications = [...notifications]
    .sort(
      (a, b) =>
        new Date(b.date).getTime() -
        new Date(a.date).getTime(),
    )
    .slice(0, 4)

  return (
    <div className="absolute right-0 top-full z-50 mt-3 w-[min(380px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-border px-4 py-4">
        <div>
          <h3 className="font-semibold text-heading">
            Notifications
          </h3>

          <p className="mt-1 text-xs text-muted">
            {counts.unread} unread notifications
          </p>
        </div>

        {counts.unread > 0 && (
          <button
            type="button"
            onClick={onMarkAllAsRead}
            className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700"
          >
            <CheckCheck size={15} />
            Mark all read
          </button>
        )}
      </div>

      <div className="max-h-[420px] overflow-y-auto">
        {recentNotifications.length > 0 ? (
          recentNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`border-b border-border p-4 ${
                notification.isRead
                  ? 'bg-white'
                  : 'bg-brand-50/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-heading">
                    {notification.title}
                  </p>

                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted">
                    {notification.message}
                  </p>

                  <p className="mt-2 text-[11px] text-muted">
                    {new Date(notification.date).toLocaleString(
                      'en-US',
                      {
                        month: 'short',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                      },
                    )}
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                    {notification.actionLink && (
                      <Link
                        to={notification.actionLink}
                        onClick={() => {
                          onMarkAsRead(notification.id)
                          onClose()
                        }}
                        className="text-xs font-semibold text-brand-600 hover:text-brand-700"
                      >
                        View details
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() => onDelete(notification.id)}
                      aria-label="Delete notification"
                      className="text-muted transition hover:text-red-600"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {!notification.isRead && (
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-600" />
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="px-5 py-10 text-center">
            <Bell
              size={25}
              className="mx-auto text-muted"
            />

            <p className="mt-3 text-sm font-semibold text-heading">
              No notifications yet
            </p>

            <p className="mt-1 text-xs text-muted">
              You're all caught up!
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-border p-3">
        <Link
          to={notificationsPath}
          onClick={onClose}
          className="block rounded-lg bg-slate-50 px-4 py-2.5 text-center text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
        >
          View all notifications
        </Link>
      </div>
    </div>
  )
}

export default NotificationDropdown
