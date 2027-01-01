
import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'

function AuthBrand() {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
        <GraduationCap size={25} />
      </div>

      <span className="text-2xl font-bold text-heading">Learnify</span>
    </Link>
  )
}

export default AuthBrand
