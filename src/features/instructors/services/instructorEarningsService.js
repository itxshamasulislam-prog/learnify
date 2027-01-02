import supabase from '../../../lib/supabase'

export async function getInstructorEarningsSummary() {
  const { data, error } = await supabase.rpc('get_instructor_earnings')

  if (error) throw error

  const summary = data?.[0] || {}

  return {
    totalEarnings: Number(summary.total_earnings || 0),
    availableBalance: Number(summary.total_earnings || 0),
    pendingPayments: Number(summary.pending_earnings || 0),
    thisMonth: 0,
    lastMonth: 0,
  }
}

export async function getInstructorMonthlyEarnings() {
  const { data, error } = await supabase.rpc(
    'get_instructor_monthly_earnings',
  )

  if (error) throw error

  return (data || []).map((item) => {
    const date = new Date(item.month)

    return {
      month: date.toLocaleString('en-US', { month: 'short' }),
      revenue: Number(item.revenue || 0),
    }
  })
}

export async function getInstructorTransactions() {
  const { data, error } = await supabase
    .from('transactions')
    .select(`
      id,
      amount,
      status,
      transaction_type,
      created_at,
      course:courses(title),
      student:profiles!transactions_student_id_fkey(name)
    `)
    .order('created_at', { ascending: false })

  if (error) throw error

  return (data || []).map((transaction) => ({
    id: transaction.id,
    course: transaction.course?.title || 'Unknown Course',
    student: transaction.student?.name || 'Unknown Student',
    amount: Number(transaction.amount || 0),
    date: transaction.created_at?.slice(0, 10) || '',
    status: transaction.status
      ? transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)
      : 'Pending',
    type:
      transaction.transaction_type === 'free_enrollment'
        ? 'Free Enrollment'
        : 'Course Sale',
  }))
}

export function filterInstructorTransactions({
  transactions,
  searchQuery = '',
  status = 'All',
}) {
  const normalizedSearch = searchQuery.trim().toLowerCase()

  return transactions.filter((transaction) => {
    const matchesSearch =
      transaction.id.toLowerCase().includes(normalizedSearch) ||
      transaction.course.toLowerCase().includes(normalizedSearch) ||
      transaction.student.toLowerCase().includes(normalizedSearch)

    const matchesStatus =
      status === 'All' || transaction.status === status

    return matchesSearch && matchesStatus
  })
}

const instructorEarningsService = {
  getSummary: getInstructorEarningsSummary,
  getMonthlyEarnings: getInstructorMonthlyEarnings,
  getTransactions: getInstructorTransactions,
  filterTransactions: filterInstructorTransactions,
}

export default instructorEarningsService