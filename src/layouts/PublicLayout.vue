<template>
  <div class="public-layout">
    <header class="public-header">
      <div class="header-inner">
        <div class="logo">SUN'S NAILS</div>
        <nav class="nav-menu">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="nav-link"
            :class="{ active: route.path === item.path }"
          >
            {{ item.label }}
          </router-link>
        </nav>
      </div>
    </header>

    <div class="sub-header" v-if="route.meta.stepHint">
      {{ route.meta.stepHint }}
    </div>

    <main class="public-main">
      <router-view />
    </main>

    <footer class="public-footer">
      <p>© 2026 Sun's Nails Studio</p>
    </footer>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
const route = useRoute();

const navItems = [
  { path: '/', label: '首页' },
  { path: '/gallery', label: '作品集' },
  { path: '/booking', label: '立即预约' },
  { path: '/login', label: '登录' }
]
</script>

<style scoped>
.public-header {
  width: 100%;
  background: linear-gradient(120deg, #faf6f1 0%, #e6dfd2 100%);
  border-bottom: 1px solid var(--color-border);
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--spacing-md);
  height: 100px;
}

.logo {
  font-weight: 600;
  font-size: 30px;
  letter-spacing: 0.08em;
  color: var(--color-text);
  font-family: "Cormorant Garamond", "Source Han Serif SC", "Songti SC", serif;
}

/* ---------------- 导航 ---------------- */
.nav-menu {
  display: flex;
  align-items: center;
  gap: 48px;
}

.nav-link {
  position: relative;
  font-size: 22px;
  letter-spacing: 0.08em;
  color: var(--color-text-secondary);
  text-decoration: none;
  padding: 6px 6px;
  transition: color 0.25s ease;
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 1px;
  background: var(--color-primary-dark);
  transition: width 0.3s ease;
}

.nav-link:hover {
  color: var(--color-text);
}

.nav-link:hover::after {
  width: 100%;
}

.nav-link.active {
  color: var(--color-text);
  font-weight: 600;
}

.nav-link.active::after {
  width: 100%;
}

.sub-header {
  padding: 12px var(--spacing-md);
  background: var(--color-primary-light);
  color: var(--color-text-secondary);
  text-align: center;
}

.public-main {
  min-height: calc(100vh - 76px - 80px);
}

.public-footer {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-light);
  border-top: 1px solid var(--color-border);
}
</style>