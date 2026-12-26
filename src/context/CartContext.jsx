import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mobihub_cart')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('mobihub_cart', JSON.stringify(items))
  }, [items])

  const addToCart = (product, color = '') => {
    const type = product.type || 'phone'
    const key = `${type}-${product.id}-${color}`
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          type,
          name: product.name,
          brand: product.brand || '',
          price: product.price,
          image: product.image,
          color,
          qty: 1,
        },
      ]
    })
  }

  const removeFromCart = (key) => setItems((prev) => prev.filter((i) => i.key !== key))

  const updateQty = (key, qty) => {
    if (qty < 1) return
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)))
  }

  const clearCart = () => setItems([])

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0)
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQty, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)