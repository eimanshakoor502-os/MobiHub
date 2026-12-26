import { createContext, useContext, useEffect, useState } from 'react'

const CompareContext = createContext()

export function CompareProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mobihub_compare')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('mobihub_compare', JSON.stringify(ids))
  }, [ids])

  // Maximum 3 phones compare ho sakte hain
  const toggleCompare = (id) =>
    setIds((prev) => {
      if (prev.includes(id)) return prev.filter((i) => i !== id)
      if (prev.length >= 3) return prev
      return [...prev, id]
    })

  const isCompared = (id) => ids.includes(id)
  const clearCompare = () => setIds([])

  return (
    <CompareContext.Provider value={{ ids, toggleCompare, isCompared, clearCompare }}>
      {children}
    </CompareContext.Provider>
  )
}

export const useCompare = () => useContext(CompareContext)