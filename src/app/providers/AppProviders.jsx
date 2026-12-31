
import QueryProvider from './QueryProvider'

function AppProviders({ children }) {
  return (
    <QueryProvider>
      {children}
    </QueryProvider>
  )
}

export default AppProviders
