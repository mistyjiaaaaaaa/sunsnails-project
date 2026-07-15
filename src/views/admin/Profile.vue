<template>
  <div class="profile">
    <section class="page-hero">
      <p class="section-eyebrow">MY PROFILE</p>
      <h1>个人资料</h1>
    </section>

    <div class="profile-card">

      <!-- 展示模式 -->
      <div v-if="!isEditing" class="profile-view">
        <div class="avatar-wrap">
          <img v-if="currentArtist.avatar" :src="currentArtist.avatar" class="avatar" />
          <div v-else class="avatar-placeholder">{{ currentArtist.name?.[0] }}</div>
        </div>

        <h2>{{ currentArtist.name }}</h2>

        <div class="info-row">
          <span class="info-label">简介</span>
          <span class="info-value">{{ currentArtist.bio }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">擅长风格</span>
          <span class="info-value">
            <span v-for="s in currentArtist.styles" :key="s" class="style-tag">{{ styleLabel(s) }}</span>
          </span>
        </div>
        <div class="info-row">
          <span class="info-label">价格区间</span>
          <span class="info-value">¥{{ currentArtist.priceRange[0] }} - ¥{{ currentArtist.priceRange[1] }}</span>
        </div>

        <button class="edit-btn" @click="startEdit">编辑资料</button>
      </div>

      <!-- 编辑模式 -->
      <el-form v-else :model="formData" label-position="top" class="edit-form">
        <el-form-item label="简介">
          <el-input v-model="formData.bio" type="textarea" :rows="3" />
        </el-form-item>

        <el-form-item label="擅长风格">
          <el-checkbox-group v-model="formData.styles">
            <el-checkbox label="french">法式</el-checkbox>
            <el-checkbox label="minimal">简约</el-checkbox>
            <el-checkbox label="gradient">渐变</el-checkbox>
            <el-checkbox label="creative">创意</el-checkbox>
          </el-checkbox-group>
        </el-form-item>

        <el-form-item label="价格区间">
          <el-slider v-model="formData.priceRange" range :min="0" :max="500" />
        </el-form-item>

        <div class="form-actions">
          <button class="footer-btn cancel" @click="isEditing = false">取消</button>
          <button class="footer-btn confirm" @click="handleSave">保存</button>
        </div>
      </el-form>

    </div>
  </div>
</template>

<script setup>
import { updateArtist } from '@/api/artists';
import { currentArtist } from '@/store/auth';
import { ElMessage } from 'element-plus';
import { ref } from 'vue';

const styleMap = {
  french: '法式',
  minimal: '简约',
  gradient: '渐变',
  creative: '创意'
}

function styleLabel(key) {
  return styleMap[key] || key
}

const formData = ref({
  bio: '',
  styles: [],
  priceRange: [0, 0]
})
const isEditing = ref(false);

function startEdit() {
  formData.value = {
    bio: currentArtist.value.bio,
    styles: [...currentArtist.value.styles],
    priceRange: [...currentArtist.value.priceRange]
  }
  isEditing.value = true;
}

async function handleSave() {
  const updated = await updateArtist(currentArtist.value.id, formData.value);
  currentArtist.value = updated;
  isEditing.value = false;
  ElMessage.success('保存成功！');
}
</script>

<style scoped>
.page-hero {
  margin-bottom: var(--spacing-lg);
}

.section-eyebrow {
  font-size: 12px;
  letter-spacing: .3em;
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: var(--spacing-xs);
}

.page-hero h1 {
  font-family: "Cormorant Garamond", "Source Han Serif SC", "Songti SC", serif;
  font-size: 30px;
  font-weight: 500;
  color: var(--color-text);
}

.profile-card {
  width: 100%;
  background: var(--color-bg-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--spacing-lg);
}

/* 展示模式 */
.profile-view {
  text-align: center;
}

.avatar-wrap {
  display: flex;
  justify-content: center;
  margin-bottom: var(--spacing-sm);
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: var(--color-primary-light);
  color: var(--color-primary-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 600;
}

.profile-view h2 {
  font-family: "Cormorant Garamond", "Source Han Serif SC", "Songti SC", serif;
  font-size: 22px;
  color: var(--color-text);
  margin-bottom: var(--spacing-md);
}

.info-row {
  display: flex;
  text-align: left;
  padding: var(--spacing-sm) 0;
  border-bottom: 1px solid var(--color-border);
  gap: var(--spacing-md);
}

.info-label {
  flex-shrink: 0;
  width: 80px;
  font-size: 13px;
  color: var(--color-text-light);
}

.info-value {
  flex: 1;
  font-size: 14px;
  color: var(--color-text);
  line-height: 1.7;
}

.style-tag {
  display: inline-block;
  background: var(--color-primary-light);
  color: var(--color-primary-dark);
  font-size: 12px;
  padding: 3px 10px;
  border-radius: 999px;
  margin: 2px 4px 2px 0;
}

.edit-btn {
  margin-top: var(--spacing-lg);
  background: var(--color-text);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  padding: 10px 28px;
  font-size: 13px;
  letter-spacing: .05em;
  cursor: pointer;
  transition: all 0.25s ease;
}

.edit-btn:hover {
  background: var(--color-primary-dark);
}

/* 编辑模式 */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: var(--spacing-sm);
}

.footer-btn {
  border: none;
  border-radius: var(--radius-sm);
  padding: 10px 24px;
  font-size: 13px;
  letter-spacing: .05em;
  cursor: pointer;
  transition: all 0.25s ease;
}

.footer-btn.cancel {
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
}

.footer-btn.confirm {
  background: var(--color-text);
  color: #fff;
}

.footer-btn.confirm:hover {
  background: var(--color-primary-dark);
}
</style>