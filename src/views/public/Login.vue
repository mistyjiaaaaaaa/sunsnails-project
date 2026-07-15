<template>
  <div class="login-page">
    <div class="login-card">

      <p class="section-eyebrow">STUDIO MEMBER</p>
      <h1>美甲师登录</h1>
      <p class="section-desc">欢迎回来，请登录管理你的工作台</p>

      <el-form :model="formData" label-position="top" @submit.prevent>
        <el-form-item label="账号">
          <el-input v-model="formData.username" placeholder="请输入账号" />
        </el-form-item>

        <el-form-item label="密码">
          <el-input v-model="formData.password" type="password" placeholder="请输入密码" show-password />
        </el-form-item>

        <el-button class="login-btn" @click="handleLogin">
          登 录
        </el-button>
      </el-form>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { login } from '@/store/auth.js';
import { ElMessage } from 'element-plus';

const router = useRouter();
const formData = ref({
  username: '',
  password: ''
})
function handleLogin() {
  const success = login(formData.value.username, formData.value.password);
  if (success) {
    ElMessage.success('登录成功！');
    router.push('/admin/dashboard');
  } else {
    ElMessage.error('请输入账号密码');
  }
}
</script>

<style scoped>
.login-page {
  min-height: calc(100vh - 72px - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  padding: var(--spacing-md);
}

.login-card {
  width: 100%;
  max-width: 400px;
  background: var(--color-bg-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl) var(--spacing-lg);
  text-align: center;
}

.section-eyebrow {
  font-size: 12px;
  letter-spacing: .45em;
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
}

.login-card h1 {
  font-family: "Cormorant Garamond", "Source Han Serif SC", "Songti SC", serif;
  font-size: 30px;
  font-weight: 500;
  letter-spacing: .06em;
  color: var(--color-text);
  margin-bottom: var(--spacing-xs);
}

.section-desc {
  font-size: 14px;
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}

.login-card :deep(.el-form) {
  text-align: left;
}

:deep(.el-form-item__label) {
  font-size: 14px;
  color: var(--color-text-secondary);
  letter-spacing: .03em;
}

.login-btn {
  width: 100%;
  background: var(--color-text) !important;
  border-color: var(--color-text) !important;
  color: #fff !important;
  padding: 22px 0 !important;
  border-radius: var(--radius-sm) !important;
  letter-spacing: .2em;
  margin-top: var(--spacing-xs);
  transition: all 0.25s ease;
}

.login-btn:hover {
  background: var(--color-primary-dark) !important;
  border-color: var(--color-primary-dark) !important;
}
</style>