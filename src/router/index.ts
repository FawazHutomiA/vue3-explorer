import { createRouter, createWebHistory } from 'vue-router'
import ExplorerView from '@/views/ExplorerView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: ExplorerView, // route utama menampilkan ExplorerView
  },
  // bisa ditambah route lain nanti jika perlu
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
