import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import PageNav from '../components/PageNav.jsx'
import { useStore } from '../context/StoreContext.jsx'

const nf = (n) => new Intl.NumberFormat('ar-EG').format(n)

export default function Account() {
  const { cart, wishes } = useStore()
  let user
  try {
    user = JSON.parse(localStorage.getItem('nova-user') || '{"name":"سارة أحمد","email":"sara@example.com"}')
  } catch {
    user = { name: 'سارة أحمد', email: 'sara@example.com' }
  }

  useEffect(() => {
    document.title = 'حسابي | نوفا'
  }, [])

  return (
    <>
      <PageNav links={[{ to: '/', label: '← متابعة التسوق' }]} />
      <main className="page-wrap">
        <h1 className="page-title">مرحبًا، <span>{user.name}</span> ✦</h1>
        <p className="page-subtitle">هنا تجدين ملخص حسابك وطلباتك.</p>
        <div className="account-layout">
          <aside className="account-menu">
            <div className="avatar">{user.name[0]}</div>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <Link to="/account">نظرة عامة</Link>
            <Link to="/favorites">المفضلة</Link>
            <Link to="/">التسوق</Link>
            <Link to="/login" onClick={() => localStorage.removeItem('nova-user')}>
              تسجيل الخروج
            </Link>
          </aside>
          <section className="account-main">
            <h2>نظرة عامة</h2>
            <div className="stat-grid">
              <div className="stat"><b>٠</b><span>طلبات مكتملة</span></div>
              <div className="stat"><b>{nf(wishes.length)}</b><span>منتجات مفضلة</span></div>
              <div className="stat">
                <b>{nf(cart.reduce((n, x) => n + x.qty, 0))}</b>
                <span>في حقيبة التسوق</span>
              </div>
            </div>
            <div className="info-card">
              <h3>بيانات الحساب</h3>
              <p>
                {user.name}<br />{user.email}<br />القاهرة، مصر
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
