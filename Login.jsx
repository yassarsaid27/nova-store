import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageNav from '../components/PageNav.jsx'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    document.title = 'تسجيل الدخول | نوفا'
  }, [])

  const submit = (e) => {
    e.preventDefault()
    const name = email.split('@')[0]
    localStorage.setItem('nova-user', JSON.stringify({ name, email }))
    navigate('/account')
  }

  return (
    <>
      <PageNav links={[{ to: '/', label: '← العودة للرئيسية' }]} />
      <main className="login-layout">
        <section className="login-art">
          <h1>أهلًا بك في<br />مساحتك الجميلة.</h1>
        </section>
        <section className="login-box">
          <form className="auth-form" onSubmit={submit}>
            <h1>تسجيل الدخول</h1>
            <p>سجّل دخولك لتتابع طلباتك ومفضلاتك.</p>
            <label className="field">
              البريد الإلكتروني
              <input
                required
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="field">
              كلمة المرور
              <input
                required
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <button className="checkout-btn">دخول <span>←</span></button>
            <p className="auth-note">
              ليس لديك حساب؟ <a href="#" onClick={(e) => e.preventDefault()}>أنشئ حسابًا جديدًا</a>
            </p>
          </form>
        </section>
      </main>
    </>
  )
}
