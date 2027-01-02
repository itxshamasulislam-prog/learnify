import { useEffect, useMemo, useState } from 'react'
import { Wallet } from 'lucide-react'

import EarningsOverview from '../components/earnings/EarningsOverview'
import EarningsChart from '../components/earnings/EarningsChart'
import EarningsFilters from '../components/earnings/EarningsFilters'
import EarningsTransactions from '../components/earnings/EarningsTransactions'

import instructorEarningsService from '../services/instructorEarningsService'

function InstructorEarningsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeStatus, setActiveStatus] = useState('All')
  const [summary, setSummary] = useState({})
  const [monthlyEarnings, setMonthlyEarnings] = useState([])
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
    let isMounted = true

    Promise.all([
      instructorEarningsService.getSummary(),
      instructorEarningsService.getMonthlyEarnings(),
      instructorEarningsService.getTransactions(),
    ]).then(([summaryData, monthlyData, transactionData]) => {
      if (!isMounted) return
      setSummary(summaryData)
      setMonthlyEarnings(monthlyData)
      setTransactions(transactionData)
    })

    return () => {
      isMounted = false
    }
  }, [])

  const filteredTransactions = useMemo(
    () =>
      instructorEarningsService.filterTransactions({
        transactions,
        searchQuery,
        status: activeStatus,
      }),
    [transactions, searchQuery, activeStatus],
  )

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-brand-600">
            Instructor Workspace
          </p>

          <h1 className="mt-1 text-2xl font-bold text-heading sm:text-3xl">
            Earnings
          </h1>

          <p className="mt-2 text-sm text-muted">
            Track your course revenue, available balance, and transactions.
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          <Wallet size={24} />
        </div>
      </div>

      {/* Earnings Summary */}
      <EarningsOverview summary={summary} />

      {/* Revenue Chart */}
      <EarningsChart data={monthlyEarnings} />

      {/* Transaction History */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-heading">
            Your Transactions
          </h2>

          <p className="mt-1 text-sm text-muted">
            Search and filter your course payment records.
          </p>
        </div>

        <EarningsFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeStatus={activeStatus}
          onStatusChange={setActiveStatus}
        />

        <EarningsTransactions transactions={filteredTransactions} />
      </section>
    </div>
  )
}

export default InstructorEarningsPage