import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Lock, Mail, User } from 'lucide-react'
import { Button, Input, useToast } from '@/components/ui'
import { siteName } from '@/data/nav'
import { useAuth } from '@/lib/auth'

type Mode = 'signin' | 'signup'
type Errors = { name?: string; email?: string; password?: string; form?: string }

/** Sign in / create account (demo auth: any valid email + 4-character password works). */
export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/'
  const [mode, setMode] = useState<Mode>('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)
  const signup = mode === 'signup'

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    if (signup && name.trim().length < 2) next.name = 'Enter your name'
    if (!email) next.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email'
    if (!password) next.password = 'Password is required'
    else if (signup && password.length < 6) next.password = 'Use at least 6 characters'
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    try {
      await login(email, password, signup ? name.trim() : undefined)
      toast(signup ? `Welcome to ${siteName}` : 'Signed in')
      navigate(from, { replace: true })
    } catch (err) {
      setErrors({ form: (err as Error).message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-5 py-8 sm:px-10">
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${siteName} home`}>
          <span className="flex size-9 items-center justify-center rounded-[0.65rem] bg-text text-lg font-extrabold text-bg">N</span>
          <span className="text-lg font-semibold tracking-tight lowercase">{siteName}</span>
        </Link>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-none font-semibold tracking-[-0.035em]">
            {signup ? 'Create your' : 'Welcome'} <span className="font-serif text-[1.06em] font-normal italic">{signup ? 'account' : 'back'}</span>
          </h1>
          <p className="mt-3 text-[15px] text-muted">{signup ? 'Save your wishlist and check out faster.' : 'Sign in to pick up where you left off.'}</p>

          {errors.form && (
            <div role="alert" className="mt-6 rounded-2xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">{errors.form}</div>
          )}

          <form onSubmit={onSubmit} noValidate className="mt-7 space-y-4">
            {signup && <Input label="Name" placeholder="Your name" leftIcon={<User />} value={name} onChange={(e) => setName(e.target.value)} error={errors.name} autoComplete="name" />}
            <Input label="Email" type="email" placeholder="you@example.com" leftIcon={<Mail />} value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} autoComplete="email" />
            <Input label="Password" type="password" placeholder="••••••••" leftIcon={<Lock />} value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} autoComplete={signup ? 'new-password' : 'current-password'} />
            {!signup && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex cursor-pointer items-center gap-2 text-muted">
                  <input type="checkbox" className="size-4 accent-secondary" /> Remember me
                </label>
                <button type="button" onClick={() => toast('Password reset link sent (demo)', 'info')} className="font-semibold hover:underline hover:underline-offset-4 cursor-pointer">
                  Forgot password?
                </button>
              </div>
            )}
            <Button type="submit" fullWidth size="lg" loading={loading}>{signup ? 'Create account' : 'Sign in'}</Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            {signup ? 'Already have an account?' : 'New to nexora?'}{' '}
            <button
              type="button"
              onClick={() => {
                setMode(signup ? 'signin' : 'signup')
                setErrors({})
              }}
              className="font-semibold text-text hover:underline hover:underline-offset-4 cursor-pointer"
            >
              {signup ? 'Sign in' : 'Create one'}
            </button>
          </p>
        </div>
      </div>

      <div className="relative hidden lg:block">
        <img src="/images/products/pc8.jpg" alt="" className="absolute inset-0 size-full object-cover" />
        <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-black/30" />
        <p className="absolute right-10 bottom-10 left-10 font-display text-white text-3xl leading-tight font-semibold tracking-[-0.03em]">
          Devices, <span className="font-serif text-[1.06em] font-normal italic">engineered</span> for the way you work and play.
        </p>
      </div>
    </div>
  )
}
