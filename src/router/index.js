import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/components/home.vue'
import Facility from '../pages/components/facility.vue'
import Login from '../pages/components/login.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/about',
      name: 'about',
      component: Home
    },
    {
      path: '/academics',
      name: 'academics',
      component: Home
    },
    {
      path: '/facility',
      name: 'facility',
      component: Facility
    },
    {
      path: '/admissions',
      name: 'admissions',
      component: Home
    },
    {
      path: '/research',
      name: 'research',
      component: Home
    },
    {
      path: '/students',
      name: 'students',
      component: Home
    },
    {
      path: '/faculty',
      name: 'faculty',
      component: Home
    },
    {
      path: '/contact',
      name: 'contact',
      component: Home
    },
    {
      path: '/login',
      name: 'login',
      component: Login
    }
  ]
})

export default router

