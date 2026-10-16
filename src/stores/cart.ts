import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '@/types/product'

export interface CartItem extends Product {
  quantity: number
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const totalItems = computed<number>(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const totalPrice = computed<number>(() => items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0))

  const addToCart = (product: Product): void => {
    const existing = items.value.find(item => item.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ ...product, quantity: 1 })
    }
  }

  const removeFromCart = (productId: number): void => {
    items.value = items.value.filter(item => item.id !== productId)
  }

  const updateQuantity = (productId: number, amount: number): void => {
    const item = items.value.find(item => item.id === productId)
    if (item) {
      item.quantity += amount
      if (item.quantity <= 0) {
        removeFromCart(productId)
      }
    }
  }

  const clearCart = (): void => {
    items.value = []
  }
  const isAdded = (productId: number): boolean => {
    return items.value.some(p => p.id === productId)
  }
  return { items, totalItems, totalPrice, addToCart, removeFromCart, updateQuantity, clearCart, isAdded }
}, {
  persist: true
})
