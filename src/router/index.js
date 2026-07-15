import AdminLayout from '@/layouts/AdminLayout.vue';
import PublicLayout from '@/layouts/PublicLayout.vue';
import { createRouter, createWebHistory } from 'vue-router'
import { isLoggedIn } from '@/store/auth.js';


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/', 
      component: PublicLayout,
      children: [  
        { path: '', name: 'home', component: () => import('../views/public/Home.vue') },
        { path: 'gallery', name: 'gallery', component: () => import('../views/public/Gallery.vue') },
        { path: 'booking', name: 'booking', component: () => import('../views/public/Booking.vue'), meta: { stepHint: '选择服务 → 选择时间 → 提交预约' } },
        { path: 'login', name: 'login', component: () => import('../views/public/Login.vue') },
      ],
    },
    {
      path:'/admin',
      component: AdminLayout, 
      children: [
        { path: '', redirect: '/admin/dashboard' },
        { path: 'dashboard', name: 'admin-dashboard', component: () => import('../views/admin/Dashboard.vue') },
        { path: 'order-hall', name: 'admin-order-hall', component: () => import('../views/admin/OrderHall.vue') },
        { path: 'my-bookings', name: 'admin-my-bookings', component: () => import('../views/admin/MyBookings.vue') },
        { path: 'works', name: 'admin-works', component: () => import('../views/admin/WorkManage.vue') },
        { path: 'profile', name: 'admin-profile', component: () => import('../views/admin/Profile.vue') },
      ],
    }
  ],
});

router.beforeEach((to, from) => {
  const needsAuth = to.path.startsWith('/admin')
  
  if (needsAuth && !isLoggedIn.value) {
    return '/login'
  }
})
export default router;
