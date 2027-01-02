import { useState } from 'react'
import { Bell } from 'lucide-react'

import useNotifications from '../hooks/useNotifications'
import NotificationDropdown from './NotificationDropdown'

function NotificationBell({ user, notificationsPath }) {
  const [isOpen, setIsOpen] = useState(false)

  const {
    notifications,
    counts,
    markAsRead,
    markAsUnread,
    markAllAsRead,
    deleteNotification,
  } = useNotifications(user)

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label={`Notifications, ${counts.unread} unread`}
        aria-expanded={isOpen}
        className="relative rounded-full p-2 text-body transition hover:bg-slate-100 hover:text-brand-600"
      >
        <Bell size={21} />

        {counts.unread > 0 && (
          <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
            {counts.unread > 9 ? '9+' : counts.unread}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close notifications"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div className="relative z-50">
            <NotificationDropdown
              notifications={notifications}
              counts={counts}
              onMarkAsRead={markAsRead}
              onMarkAsUnread={markAsUnread}
              onMarkAllAsRead={markAllAsRead}
              onDelete={deleteNotification}
              onClose={() => setIsOpen(false)}
              notificationsPath={notificationsPath}
            />
          </div>
        </>
      )}
    </div>
  )
}

export default NotificationBell