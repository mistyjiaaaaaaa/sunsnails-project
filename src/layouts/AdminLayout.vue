<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="logo">SUN'S</div>
      <p class="logo-sub">STUDIO ADMIN</p>

      <el-menu router :default-active="$route.path" class="admin-menu">
        <el-menu-item index="/admin/dashboard">数据看板</el-menu-item>
        <el-menu-item index="/admin/order-hall">接单大厅</el-menu-item>
        <el-menu-item index="/admin/my-bookings">我的预约</el-menu-item>
        <el-menu-item index="/admin/works">作品管理</el-menu-item>
        <el-menu-item index="/admin/profile">个人资料</el-menu-item>
      </el-menu>

      <div class="sidebar-footer">
        <p class="current-user">{{ currentArtist?.name }}</p>
        <button class="logout-btn" @click="handleLogout">退出登录</button>
      </div>
    </aside>

    <main class="admin-main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { currentArtist, logout } from '@/store/auth.js'

const router = useRouter()

function handleLogout() {
  logout()
  router.push('/login')
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: var(--color-bg);
}

/* =========================
          Sidebar
========================= */

.sidebar {
  width: 200px;
  background: var(--color-bg-white);
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  padding: 42px 0 30px;
}

/* =========================
            Logo
========================= */

.logo {
  padding: 0 42px;
  font-family: "Cormorant Garamond", "Source Han Serif SC", serif;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: .08em;
  color: var(--color-text);
}

.logo-sub {
  padding: 6px 34px 0;
  font-size: 10px;
  letter-spacing: .45em;
  color: var(--color-primary);
}

/* =========================
            Menu
========================= */

.admin-menu {
  flex: 1;
  border-right: none !important;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

:deep(.el-menu) {
  border-right: none !important;
  background: transparent;
}

:deep(.el-menu-item) {
  height: 58px;
  line-height: 58px;
  padding-left: 42px !important;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: .08em;
  color: var(--color-text);
  transition: all .3s ease;
  border-right: 3px solid transparent;
}

:deep(.el-menu-item:hover) {
  background: rgba(233, 217, 200, .35) !important;
  color: var(--color-primary-dark);
}

:deep(.el-menu-item.is-active) {
  background: rgba(221, 196, 168, .28) !important;
  color: var(--color-primary-dark) !important;
  font-weight: 600;
  border-right: 3px solid var(--color-primary);
}

/* =========================
          Footer
========================= */

.sidebar-footer {
  padding: 28px 42px;
  border-top: 1px solid var(--color-border);
}

.current-user {
  margin-bottom: 14px;
  font-size: 16px;
  color: var(--color-text);
  letter-spacing: .05em;
  margin-bottom: 16px;
}

.logout-btn {
  width: 100%;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  padding: 10px 0;
  font-size: 14px;
  letter-spacing: .15em;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all .3s ease;
}

.logout-btn:hover {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}

/* =========================
            Main
========================= */

.admin-main {
  flex: 1;

  padding: 42px;

  overflow-y: auto;
}
</style>