
import { ReceiptText } from 'lucide-react'

const statusStyles = {
  Completed: 'bg-green-50 text-green-700',
  Pending: 'bg-amber-50 text-amber-700',
  Failed: 'bg-red-50 text-red-700',
}

function EarningsTransactions({ transactions }) {
  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })

  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-white">
      <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="text-lg font-bold text-heading">
            Transaction History
          </h2>
          <p className="mt-1 text-sm text-muted">
            Review your recent course transactions.
          </p>
        </div>

        <span className="text-sm text-muted">
          {transactions.length} transactions
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="px-5 py-14 text-center">
          <ReceiptText size={36} className="mx-auto text-slate-300" />
          <h3 className="mt-3 font-semibold text-heading">
            No transactions found
          </h3>
          <p className="mt-1 text-sm text-muted">
            Try changing your search or status filter.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-muted">
                <th className="px-6 py-4">Transaction</th>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="text-sm">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-heading">
                      {transaction.course}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {transaction.id} · {transaction.type}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {transaction.student}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {formatDate(transaction.date)}
                  </td>

                  <td className="px-6 py-4 font-semibold text-heading">
                    {formatCurrency(transaction.amount)}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        statusStyles[transaction.status] ||
                        'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default EarningsTransactions
