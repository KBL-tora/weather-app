import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Hourly from '../views/Hourly.vue'
import ThreeDay from '../views/ThreeDay.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/hourly', component: Hourly },
  { path: '/forecast', component: ThreeDay },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
