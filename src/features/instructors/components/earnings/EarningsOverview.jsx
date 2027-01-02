import {
  ArrowDownToLine,
  Clock3,
  DollarSign,
  Wallet,
} from 'lucide-react'

const overviewItems = [
  {
    key: 'totalEarnings',
    label: 'Total Earnings',
    description: 'Lifetime course revenue',
    icon: DollarSign,
    iconStyle: 'bg-blue-50 text-blue-600',
  },
  {
    key: 'availableBalance',
    label: 'Available Balance',
    description: 'Available for payout',
    icon: Wallet,
    iconStyle: 'bg-green-50 text-green-600',
  },
  {
    key: 'pendingPayments',
    label: 'Pending Payments',
    description: 'Payments being processed',
    icon: Clock3,
    iconStyle: 'bg-amber-50 text-amber-600',
  },
  {
    key: 'thisMonth',
    label: 'This Month',
    description: 'Revenue generated this month',
    icon: ArrowDownToLine,
    iconStyle: 'bg-purple-50 text-purple-600',
  },
]

function EarningsOverview({ summary }) {
  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(amount)

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {overviewItems.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.key}
            className="rounded-2xl border border-border bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted">
                  {item.label}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-heading">
                  {formatCurrency(summary[item.key] ?? 0)}
                </h3>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.iconStyle}`}
              >
                <Icon size={22} />
              </div>
            </div>

            <p className="mt-3 text-xs text-muted">
              {item.description}
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default EarningsOverview