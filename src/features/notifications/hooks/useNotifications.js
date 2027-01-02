
import { useCallback, useEffect, useMemo, useState } from 'react'
import notificationService from '../services/notificationService'

function useNotifications(user) {
  const [notifications, setNotifications] = useState([])

  const refreshNotifications = useCallback(async () => {
    if (!user?.id) {
      setNotifications([])
      return
    }

    try {
      setNotifications(await notificationService.getNotifications(user))
    } catch {
      setNotifications([])
    }
  }, [user])

  useEffect(() => {
    let isMounted = true

    if (!user?.id) {
      return () => {
        isMounted = false
      }
    }

    notificationService
      .getNotifications(user)
      .then((rows) => {
        if (isMounted) setNotifications(rows)
      })
      .catch(() => {
        if (isMounted) setNotifications([])
      })

    return () => {
      isMounted = false
    }
  }, [user])

  const counts = useMemo(() => {
    const unread = notifications.filter(
      (notification) => !notification.isRead,
    ).length

    return {
      all: notifications.length,
      unread,
      read: notifications.length - unread,
    }
  }, [notifications])

  const markAsRead = async (notificationId) => {
    await notificationService.markAsRead(user, notificationId)
    await refreshNotifications()
  }

  const markAsUnread = async (notificationId) => {
    await notificationService.markAsUnread(user, notificationId)
    await refreshNotifications()
  }

  const markAllAsRead = async () => {
    await notificationService.markAllAsRead(user)
    await refreshNotifications()
  }

  const deleteNotification = async (notificationId) => {
    await notificationService.deleteNotification(user, notificationId)
    await refreshNotifications()
  }

  const clearNotifications = async () => {
    await notificationService.clearNotifications(user)
    await refreshNotifications()
  }

  return {
    notifications,
    counts,
    markAsRead,
    markAsUnread,
    markAllAsRead,
    deleteNotification,
    clearNotifications,
  }
}

export default useNotifications
