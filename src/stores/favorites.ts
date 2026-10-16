import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Product } from '@/types/product'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<Product[]>([])

  const toggleFavorite = (product: Product): void => {
    const index = items.value.findIndex(p => p.id === product.id)
    if (index === -1) {
      items.value.push(product)
    } else {
      items.value.splice(index, 1)
    }
  }

  const isFavorite = (productId: number): boolean => {
    return items.value.some(p => p.id === productId)
  }

  return { items, toggleFavorite, isFavorite }
}, {
  persist: true
})
