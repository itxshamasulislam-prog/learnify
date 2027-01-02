import supabase from '../../../lib/supabase'

const normalizeNotification = (notification) => ({
  ...notification,
  date: notification.created_at,
  isRead: Boolean(notification.read_at),
  actionLabel: notification.action_url
    ? 'View Details'
    : null,
  actionLink: notification.action_url,
})

const getNotifications = async (user) => {
  if (!user?.id) return []

  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('recipient_id', user.id)
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data || []).map(normalizeNotification)
}

const markAsRead = async (notificationId) => {
  const { error } = await supabase.rpc('mark_notification_read', {
    p_notification_id: notificationId,
  })

  if (error) throw error
}

const markAsUnread = async (notificationId) => {
  const { error } = await supabase
    .from('notifications')
    .update({ read_at: null })
    .eq('id', notificationId)

  if (error) throw error
}

const markAllAsRead = async (user) => {
  if (!user?.id) return

  const { error } = await supabase
    .from('notifications')
    .update({ read_at: new Date().toISOString() })
    .eq('recipient_id', user.id)
    .is('read_at', null)

  if (error) throw error
}

const deleteNotification = async (notificationId) => {
  const { error } = await supabase
    .from('notifications')
    .delete()
    .eq('id', notificationId)

  if (error) throw error
}

const clearNotifications = async (user) => {
  if (!user?.id) return

  const { error } = await supabase
    .from('notifications')
    .delete()
    .eq('recipient_id', user.id)

  if (error) throw error
}

const getRecipients = async () => {
  const { data, error } = await supabase
    .from('profiles')
    .select('id,name,email,role')
    .order('name')

  if (error) throw error
  return data || []
}

const createAdminNotification = async ({
  recipientId,
  type,
  title,
  message,
  actionUrl,
  courseId,
}) => {
  const { data, error } = await supabase.rpc(
    'admin_create_notification',
    {
      p_recipient_id: recipientId || null,
      p_type: type,
      p_title: title,
      p_message: message,
      p_action_url: actionUrl || null,
      p_course_id: courseId || null,
    },
  )

  if (error) throw error
  return data
}

const notificationService = {
  getNotifications,
  markAsRead,
  markAsUnread,
  markAllAsRead,
  deleteNotification,
  clearNotifications,
  getRecipients,
  createAdminNotification,
}

export default notificationService