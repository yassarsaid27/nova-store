import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react'
import { products } from '../data/products.js'

const StoreContext = createContext(null)

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key) || fallback)
  } catch {
    return JSON.parse(fallback)
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => read('nova-cart', '[]'))
  const [wishes, setWishes] = useState(() => read('nova-wishes', '[]'))
  const [toastText, setToastText] = useState('')
  const [toastShow, setToastShow] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    localStorage.setItem('nova-cart', JSON.stringify(cart))
  }, [cart])
  useEffect(() => {
    localStorage.setItem('nova-wishes', JSON.stringify(wishes))
  }, [wishes])

  const toast = useCallback((text) => {
    setToastText(text)
    setToastShow(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToastShow(false), 2300)
  }, [])

  const addToCart = useCallback((id, { silent = false } = {}) => {
    const p = products.find((x) => x.id === id)
    if (!p) return
    setCart((c) =>
      c.some((x) => x.id === id)
        ? c.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x))
        : [...c, { ...p, qty: 1 }]
    )
    if (!silent) toast('تمت إضافة المنتج إلى الحقيبة')
  }, [toast])

  const changeQty = (id, change) =>
    setCart((c) =>
      c
        .map((x) => (x.id === id ? { ...x, qty: x.qty + change } : x))
        .filter((x) => x.qty >= 1)
    )

  const removeFromCart = (id) => setCart((c) => c.filter((x) => x.id !== id))

  const toggleWish = (id) =>
    setWishes((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))

  const value = {
    cart, wishes, addToCart, changeQty, removeFromCart, toggleWish,
    toast, toastText, toastShow,
  }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
