
import { useMemo, useState } from 'react'
import {
  Bell,
  CheckCheck,
  Search,
  Trash2,
} from 'lucide-react'

import { studentNotifications } from '../../../data/studentNotifications'
import NotificationCard from '../components/notifications/NotificationCard'
import NotificationFilters from '../components/notifications/NotificationFilters'

function StudentNotificationsPage() {
  const [notifications, setNotifications] = useState(
    studentNotifications,
  )
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Calculate notification counts
  const counts = useMemo(() => {
    const unread = notifications.filter(
      (notification) => !notification.isRead,
    ).length

    const read = notifications.length - unread

    return {
      all: notifications.length,
      unread,
      read,
    }
  }, [notifications])

  // Filter notifications
  const filteredNotifications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return notifications
      .filter((notification) => {
        const matchesFilter =
          activeFilter === 'all' ||
          (activeFilter === 'unread' && !notification.isRead) ||
          (activeFilter === 'read' && notification.isRead)

        const matchesSearch =
          !query ||
          notification.title.toLowerCase().includes(query) ||
          notification.message.toLowerCase().includes(query) ||
          notification.type.toLowerCase().includes(query)

        return matchesFilter && matchesSearch
      })
      .sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime(),
      )
  }, [notifications, activeFilter, searchQuery])

  // Mark one notification as read
  const handleMarkAsRead = (notificationId) => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, isRead: true }
          : notification,
      ),
    )
  }

  // Mark all notifications as read
  const handleMarkAllAsRead = () => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) => ({
        ...notification,
        isRead: true,
      })),
    )
  }

  // Delete one notification
  const handleDelete = (notificationId) => {
    setNotifications((currentNotifications) =>
      currentNotifications.filter(
        (notification) => notification.id !== notificationId,
      ),
    )
  }

  // Clear all notifications
  const handleClearAll = () => {
    setNotifications([])
  }

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Bell size={21} />
            </div>

            <h1 className="text-2xl font-bold text-heading">
              Notifications
            </h1>

            {counts.unread > 0 && (
              <span className="rounded-full bg-brand-100 px-2.5 py-1 text-xs font-semibold text-brand-700">
                {counts.unread} new
              </span>
            )}
          </div>

          <p className="mt-2 text-sm text-muted">
            Stay updated with your courses, quizzes, certificates, and
            learning activities.
          </p>
        </div>

        {notifications.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {counts.unread > 0 && (
              <button
                type="button"
                onClick={handleMarkAllAsRead}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-body transition hover:bg-slate-50"
              >
                <CheckCheck size={16} />
                Mark all as read
              </button>
            )}

            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-2 rounded-xl border border-red-100 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={16} />
              Clear all
            </button>
          </div>
        )}
      </header>

      {/* Notification Summary */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center gap-2 text-muted">
            <Bell size={18} />
            <span className="text-sm font-medium">
              Total Notifications
            </span>
          </div>

          <p className="mt-3 text-3xl font-bold text-heading">
            {counts.all}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center gap-2 text-brand-600">
            <Bell size={18} />
            <span className="text-sm font-medium">Unread</span>
          </div>

          <p className="mt-3 text-3xl font-bold text-heading">
            {counts.unread}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center gap-2 text-emerald-600">
            <CheckCheck size={18} />
            <span className="text-sm font-medium">Read</span>
          </div>

          <p className="mt-3 text-3xl font-bold text-heading">
            {counts.read}
          </p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <NotificationFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            counts={counts}
          />

          <div className="relative w-full lg:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search notifications..."
              className="w-full rounded-xl border border-border bg-white py-2.5 pl-10 pr-4 text-sm text-heading outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>

        {/* Notification List */}
        {filteredNotifications.length > 0 ? (
          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                onMarkAsRead={handleMarkAsRead}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-white px-5 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-muted">
              <Bell size={25} />
            </div>

            <h3 className="mt-4 text-lg font-semibold text-heading">
              {notifications.length === 0
                ? 'No notifications yet'
                : 'No notifications found'}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">
              {notifications.length === 0
                ? "You're all caught up. New learning updates will appear here."
                : 'Try changing your filter or search for something else.'}
            </p>

            {(searchQuery || activeFilter !== 'all') &&
              notifications.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('')
                    setActiveFilter('all')
                  }}
                  className="mt-4 text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  Clear filters
                </button>
              )}
          </div>
        )}
      </section>
    </div>
  )
}

export default StudentNotificationsPage
