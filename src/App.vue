<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import LoginModal from './components/modals/LoginModal.vue'
import RegisterModal from './components/modals/RegisterModal.vue'

const authStore = useAuthStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const route = useRoute()
const isMenuOpen = ref(false)
watch(() => route.fullPath, () => { isMenuOpen.value = false })
const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') isMenuOpen.value = false
}
onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
onMounted(() => authStore.checkAuth())
</script>

<template>
  <div class="flex min-h-dvh flex-col justify-between">
    <div class="mx-auto w-full max-w-[1440px] px-4 sm:px-6 mb-12 lg:mb-25">
      <nav class="py-3 border-b border-slate-200">
        <div class="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div class="flex min-w-0 flex-1 items-center gap-3">
            <img
              src="/logo.svg"
              alt="Behoof"
              class="w-36 sm:w-auto"
            />
            <p class="hidden text-xs text-slate-500 sm:block sm:text-sm sm:text-slate-800">
              Лучшие цены <br />
              в интернет-магазинах
            </p>
          </div>
          <button type="button" class="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 sm:hidden" :aria-expanded="isMenuOpen" aria-controls="mobile-menu" :aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'" @click="isMenuOpen = !isMenuOpen">
            <svg v-if="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <div class="hidden min-w-0 items-center justify-end gap-2 sm:flex sm:gap-3 lg:order-last">
            <template v-if="authStore.isAuthenticated">
              <span class="max-w-24 truncate text-sm font-medium text-slate-700 sm:max-w-48">{{ authStore.user?.fullName }}</span>
              <button @click="authStore.logout" class="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">Выйти</button>
            </template>
            <template v-else>
              <button @click="authStore.activeModal = 'login'" class="rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">Войти</button>
              <button @click="authStore.activeModal = 'register'" class="rounded-lg bg-red-500 px-2 py-2 text-sm font-medium text-white transition hover:bg-red-400">Регистрация</button>
            </template>
          </div>
          <ul class="hidden w-full gap-2 text-sm sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3 lg:w-auto lg:gap-6">
            <li>
              <RouterLink
                :to="{ name: 'catalog' }"
                class="flex min-h-12 items-center gap-2 rounded-xl bg-slate-100 px-3 font-medium transition hover:bg-slate-200 sm:gap-3 sm:bg-transparent sm:p-0 sm:hover:bg-transparent"
              >
                <span class="rounded-xl sm:bg-slate-100 sm:p-3.5 sm:hover:bg-slate-200 transition">
                  <img
                    src="/catalog-icon.svg"
                    alt=""
                  />
                </span>
                Каталог
              </RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ name: 'cart' }"
                class="flex min-h-12 items-center gap-2 rounded-xl bg-slate-100 px-3 font-medium transition hover:bg-slate-200 sm:gap-3 sm:bg-transparent sm:p-0 sm:hover:bg-transparent"
              >
                <span class="rounded-xl sm:bg-slate-100 sm:p-3.5 sm:hover:bg-slate-200 transition">
                  <img
                    src="/cart-icon.svg"
                    alt=""
                  />
                </span>
                Корзина ({{ cartStore.totalItems }})
              </RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ name: 'favorites' }"
                class="flex min-h-12 items-center gap-2 rounded-xl bg-slate-100 px-3 font-medium transition hover:bg-slate-200 sm:gap-3 sm:bg-transparent sm:p-0 sm:hover:bg-transparent"
              >
                <span class="rounded-xl sm:bg-slate-100 sm:p-3.5 sm:hover:bg-slate-200 transition">
                  <img
                    src="/like-outline.svg"
                    alt=""
                  />
                </span>
                Избранное ({{ favoritesStore.items.length }})
              </RouterLink>
            </li>
            <li v-if="authStore.isAuthenticated">
              <RouterLink
                :to="{ name: 'orders' }"
                class="flex min-h-12 items-center gap-2 rounded-xl bg-slate-100 px-3 font-medium transition hover:bg-slate-200 sm:gap-3 sm:bg-transparent sm:p-0 sm:hover:bg-transparent"
              >
                <span class="rounded-xl sm:bg-slate-100 sm:p-3.5 sm:hover:bg-slate-200 transition">
                  <img
                    src="/orders-icon.svg"
                    alt=""
                  />
                </span>
                Заказы
              </RouterLink>
            </li>
          </ul>
          <div v-if="isMenuOpen" id="mobile-menu" class="w-full space-y-3 border-t border-slate-100 pt-3 sm:hidden">
            <ul class="grid grid-cols-2 gap-2 text-sm font-medium">
              <li><RouterLink :to="{ name: 'catalog' }" @click="isMenuOpen = false" class="flex min-h-12 items-center gap-2 rounded-xl bg-slate-100 px-3 hover:bg-slate-200"><img src="/catalog-icon.svg" alt="" />Каталог</RouterLink></li>
              <li><RouterLink :to="{ name: 'cart' }" @click="isMenuOpen = false" class="flex min-h-12 items-center gap-2 rounded-xl bg-slate-100 px-3 hover:bg-slate-200"><img src="/cart-icon.svg" alt="" />Корзина ({{ cartStore.totalItems }})</RouterLink></li>
              <li><RouterLink :to="{ name: 'favorites' }" @click="isMenuOpen = false" class="flex min-h-12 items-center gap-2 rounded-xl bg-slate-100 px-3 hover:bg-slate-200"><img src="/like-outline.svg" alt="" />Избранное ({{ favoritesStore.items.length }})</RouterLink></li>
              <li v-if="authStore.isAuthenticated"><RouterLink :to="{ name: 'orders' }" @click="isMenuOpen = false" class="flex min-h-12 items-center gap-2 rounded-xl bg-slate-100 px-3 hover:bg-slate-200"><img src="/orders-icon.svg" alt="" />Заказы</RouterLink></li>
            </ul>
            <div class="flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <template v-if="authStore.isAuthenticated">
                <span class="min-w-0 truncate text-sm font-medium text-slate-700">{{ authStore.user?.fullName }}</span>
                <button @click="authStore.logout(); isMenuOpen = false" class="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Выйти</button>
              </template>
              <template v-else>
                <button @click="authStore.activeModal = 'login'; isMenuOpen = false" class="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">Войти</button>
                <button @click="authStore.activeModal = 'register'; isMenuOpen = false" class="flex-1 rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white hover:bg-red-400">Регистрация</button>
              </template>
            </div>
          </div>
        </div>
      </nav>
      <RouterView />
    </div>
    <LoginModal :is-open="authStore.activeModal === 'login'" @close="authStore.activeModal = null" @switch-to-register="authStore.activeModal = 'register'" />
    <RegisterModal :is-open="authStore.activeModal === 'register'" @close="authStore.activeModal = null" @switch-to-login="authStore.activeModal = 'login'" />
    <footer class="p-6 bg-slate-100">
      <div class="text-center text-slate-500">
        Copyright © 2023 Behoof, Inc. Все права защищены
      </div>
    </footer>
  </div>
</template>

<style scoped></style>
