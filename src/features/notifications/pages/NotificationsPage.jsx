
import { useEffect, useMemo, useState } from 'react'
import {
  Bell,
  CheckCheck,
  Trash2,
  BellRing,
} from 'lucide-react'

import useAuth from '../../auth/hooks/useAuth'
import useNotifications from '../hooks/useNotifications'
import notificationService from '../services/notificationService'
import { toast } from 'sonner'
import NotificationCard from '../components/NotificationCard'
import NotificationFilters from '../components/NotificationFilters'

function NotificationsPage() {
  const { user } = useAuth()

  const {
    notifications,
    counts,
    markAsRead,
    markAsUnread,
    markAllAsRead,
    deleteNotification,
    clearNotifications,
  } = useNotifications(user)

  const [activeFilter, setActiveFilter] = useState('all')
  const [recipients, setRecipients] = useState([])
  const [recipientId, setRecipientId] = useState('broadcast')
  const [notificationType, setNotificationType] = useState('announcement')
  const [notificationTitle, setNotificationTitle] = useState('')
  const [notificationMessage, setNotificationMessage] = useState('')
  const [isCreating, setIsCreating] = useState(false)

  useEffect(() => {
    if (user?.role !== 'admin') return

    let isMounted = true

    notificationService
      .getRecipients()
      .then((rows) => {
        if (isMounted) setRecipients(rows)
      })

    return () => {
      isMounted = false
    }
  }, [user])

  const handleCreateNotification = async (event) => {
    event.preventDefault()

    if (!notificationTitle.trim() || !notificationMessage.trim()) {
      toast.error('Title and message are required.')
      return
    }

    try {
      setIsCreating(true)

      await notificationService.createAdminNotification({
        recipientId:
          recipientId === 'broadcast' ? null : recipientId,
        type: notificationType,
        title: notificationTitle,
        message: notificationMessage,
      })

      toast.success(
        recipientId === 'broadcast'
          ? 'Notification broadcast successfully.'
          : 'Notification sent successfully.',
      )

      setNotificationTitle('')
      setNotificationMessage('')
      setRecipientId('broadcast')
      setNotificationType('announcement')

    } catch (error) {
      toast.error(error.message || 'Unable to create notification')
    } finally {
      setIsCreating(false)
    }
  }
  const [searchQuery, setSearchQuery] = useState('')

  const filteredNotifications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return [...notifications]
      .filter((notification) => {
        if (activeFilter === 'unread') {
          return !notification.isRead
        }

        if (activeFilter === 'read') {
          return notification.isRead
        }

        return true
      })
      .filter((notification) => {
        return (
          notification.title.toLowerCase().includes(query) ||
          notification.message.toLowerCase().includes(query)
        )
      })
      .sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime(),
      )
  }, [notifications, activeFilter, searchQuery])

  const roleLabel = {
    student: 'Stay updated with your learning activities.',
    instructor: 'Stay updated with your teaching activities.',
    admin: 'Stay updated with platform activities.',
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <BellRing size={23} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-heading">
                Notifications
              </h1>

              <p className="mt-1 text-sm text-muted">
                {roleLabel[user?.role] ||
                  'Stay updated with your latest activities.'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {counts.unread > 0 && (
            <button
              type="button"
              onClick={markAllAsRead}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-heading transition hover:bg-slate-50"
            >
              <CheckCheck size={17} />
              Mark all as read
            </button>
          )}

          {notifications.length > 0 && (
            <button
              type="button"
              onClick={clearNotifications}
              className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={17} />
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Total Notifications
            </p>

            <Bell size={20} className="text-brand-600" />
          </div>

          <p className="mt-3 text-3xl font-bold text-heading">
            {counts.all}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Unread
            </p>

            <BellRing size={20} className="text-amber-500" />
          </div>

          <p className="mt-3 text-3xl font-bold text-heading">
            {counts.unread}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Read
            </p>

            <CheckCheck size={20} className="text-green-600" />
          </div>

          <p className="mt-3 text-3xl font-bold text-heading">
            {counts.read}
          </p>
        </div>
      </div>

      {user?.role === 'admin' && (
        <form
          onSubmit={handleCreateNotification}
          className="grid gap-4 rounded-2xl border border-border bg-white p-5 sm:grid-cols-2 sm:p-6"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-heading">
              Recipient
            </label>
            <select
              value={recipientId}
              onChange={(event) => setRecipientId(event.target.value)}
              className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none"
            >
              <option value="broadcast">All users</option>
              {recipients.map((recipient) => (
                <option key={recipient.id} value={recipient.id}>
                  {recipient.name} — {recipient.role}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-heading">
              Type
            </label>
            <select
              value={notificationType}
              onChange={(event) => setNotificationType(event.target.value)}
              className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none"
            >
              <option value="announcement">Announcement</option>
              <option value="course">Course</option>
              <option value="enrollment">Enrollment</option>
              <option value="payment">Payment</option>
              <option value="review">Review</option>
              <option value="quiz">Quiz</option>
              <option value="certificate">Certificate</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-heading">
              Title
            </label>
            <input
              value={notificationTitle}
              onChange={(event) => setNotificationTitle(event.target.value)}
              placeholder="Notification title"
              className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-heading">
              Message
            </label>
            <textarea
              value={notificationMessage}
              onChange={(event) => setNotificationMessage(event.target.value)}
              rows={4}
              placeholder="Write the notification message"
              className="w-full resize-y rounded-xl border border-border px-4 py-3 text-sm outline-none"
              required
            />
          </div>

          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={isCreating}
              className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              {isCreating ? 'Sending...' : 'Send notification'}
            </button>
          </div>
        </form>
      )}

      {/* Notification List */}
      <section className="overflow-hidden rounded-2xl border border-border bg-white">
        <div className="border-b border-border p-5 sm:p-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2 className="text-lg font-bold text-heading">
                All Notifications
              </h2>

              <p className="mt-1 text-sm text-muted">
                Manage and review your recent notifications.
              </p>
            </div>

            <NotificationFilters
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              counts={counts}
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
              placeholder="Search notifications..."
              aria-label="Search notifications"
              className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-heading outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>

        <div className="divide-y divide-border">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                onMarkAsRead={markAsRead}
                onMarkAsUnread={markAsUnread}
                onDelete={deleteNotification}
              />
            ))
          ) : (
            <div className="px-5 py-16 text-center">
              <Bell
                size={38}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 font-semibold text-heading">
                No notifications found
              </h3>

              <p className="mt-2 text-sm text-muted">
                {searchQuery
                  ? 'Try changing your search keywords.'
                  : 'There are no notifications in this category.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default NotificationsPage
