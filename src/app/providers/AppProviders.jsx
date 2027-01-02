
import AuthProvider from './AuthProvider'
import QueryProvider from './QueryProvider'

function AppProviders({ children }) {
  return (
    <AuthProvider>
      <QueryProvider>
        {children}
      </QueryProvider>
    </AuthProvider>
  )
}

export default AppProviders
