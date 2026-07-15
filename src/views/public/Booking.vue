<template>
  <div class="booking">

    <section class="booking-hero">
      <p class="section-eyebrow">RESERVE YOUR MOMENT</p>
      <h1>在线预约</h1>
      <p class="section-desc">选择心仪的款式，或告诉我们你的想法</p>
    </section>

    <div class="booking-body">

      <!-- 左侧：款式信息 / 自定义描述 -->
      <div class="booking-left">

        <div v-if="selectedWork" class="work-summary">
          <p class="card-label">您选择的款式</p>
          <img :src="selectedWork.image" class="summary-image" />
          <h3>{{ selectedWork.title }}</h3>
          <p class="summary-price">¥{{ selectedWork.price }}</p>
        </div>

        <div v-else class="custom-booking">
          <p class="card-label">自定义预约</p>

          <div class="upload-area">
            <label class="upload-btn">
              <input type="file" accept="image/*" @change="handleFileChange" hidden />
              <span v-if="!previewImage">+ 上传参考图片</span>
              <img v-else :src="previewImage" class="preview-image" />
            </label>
          </div>

          <el-input
            v-model="formData.description"
            type="textarea"
            :rows="4"
            placeholder="请描述一下你想要的效果，例如颜色、风格、长度"
            class="desc-input"
          />
        </div>

      </div>

      <!-- 右侧：预约信息表单 -->
      <div class="booking-right">
        <p class="card-label">预约信息</p>

        <el-form :model="formData" :rules="rules" ref="formRef" label-position="top">
          <el-form-item label="姓名" prop="customerName">
            <el-input v-model="formData.customerName" placeholder="请输入您的姓名" />
          </el-form-item>

          <el-form-item label="联系电话" prop="phone">
            <el-input v-model="formData.phone" placeholder="请输入联系电话" />
          </el-form-item>

          <div class="form-row">
            <el-form-item label="预约日期" prop="date">
              <el-date-picker v-model="formData.date" type="date" placeholder="选择日期" style="width: 100%" />
            </el-form-item>

            <el-form-item label="预约时间" prop="time">
              <el-time-picker v-model="formData.time" placeholder="选择时间" style="width: 100%" />
            </el-form-item>
          </div>

          <el-button class="submit-btn" @click="handleSubmit">
            提交预约
          </el-button>
        </el-form>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import worksData from '@/api/mock/worksData';
import { createBooking } from '@/api/bookings';
import { ElMessage } from 'element-plus';
import { uploadImage } from '@/api/upload';

const formRef = ref(null)

const rules = {
  customerName: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  date: [
    { required: true, message: '请选择日期', trigger: 'change' }
  ],
  time: [
    { required: true, message: '请选择时间', trigger: 'change' }
  ]
}

const formData = ref({
  customerName: '',
  phone: '',
  date: '',
  time: '',
  description: ''
});

async function handleSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const bookingPayload = {
        ...formData.value,
        workId: selectedWork.value ? selectedWork.value.id : null
      }
      await createBooking(bookingPayload);
      ElMessage.success('预约提交成功');
    } else {
      console.log('验证失败')
    }
  })
}

const route = useRoute();

const selectedWork = computed(() => {
  const workId = route.query.workId;
  if (!workId) return null;
  return worksData.find(item => item.id === Number(workId));
})

const previewImage = ref(null);

async function handleFileChange(e) {
  const file = e.target.files[0];
  if (!file) return;
  previewImage.value = await uploadImage(file);
}
</script>

<style scoped>
.booking {
  background: var(--color-bg);
  padding-bottom: var(--spacing-xl);
  min-height: 100%;
}

/* ---------------- 标题区 ---------------- */
.booking-hero {
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
  padding: 70px var(--spacing-md) 50px;
}

.section-eyebrow {
  font-size: 12px;
  letter-spacing: .45em;
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
}

.booking-hero h1 {
  font-family: "Cormorant Garamond", "Source Han Serif SC", "Songti SC", serif;
  font-size: 40px;
  font-weight: 500;
  letter-spacing: .08em;
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

.section-desc {
  color: var(--color-text-secondary);
  font-size: 16px;
}

/* ---------------- 主体布局 ---------------- */
.booking-body {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
  display: flex;
  gap: var(--spacing-lg);
  align-items: flex-start;
}

.booking-left,
.booking-right {
  flex: 1;
  background: var(--color-bg-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
}

.card-label {
  font-size: 14px;
  letter-spacing: .2em;
  color: var(--color-text-light);
  margin-bottom: var(--spacing-md);
}

/* ---------------- 款式展示 ---------------- */
.summary-image {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-sm);
}

.work-summary h3 {
  font-size: 18px;
  color: var(--color-text);
  margin-bottom: 4px;
}

.summary-price {
  color: var(--color-primary-dark);
  font-weight: 600;
  font-size: 16px;
}

/* ---------------- 自定义预约 ---------------- */
.upload-area {
  margin-bottom: var(--spacing-md);
}

.upload-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 1 / 1;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-light);
  font-size: 15px;
  cursor: pointer;
  transition: all 0.25s ease;
  overflow: hidden;
}

.upload-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary-dark);
}

.preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.desc-input :deep(textarea) {
  border-radius: var(--radius-sm);
}

/* ---------------- 表单 ---------------- */
.form-row {
  display: flex;
  gap: var(--spacing-sm);
}

.form-row .el-form-item {
  flex: 1;
}

:deep(.el-form-item__label) {
  color: var(--color-text-secondary);
  font-size: 15px;
  letter-spacing: .05em;
}

.submit-btn {
  width: 100%;
  background: var(--color-text) !important;
  border-color: var(--color-text) !important;
  color: #fff !important;
  padding: 22px 0 !important;
  border-radius: var(--radius-sm) !important;
  letter-spacing: .15em;
  margin-top: var(--spacing-xs);
  transition: all 0.25s ease;
}

.submit-btn:hover {
  background: var(--color-primary-dark) !important;
  border-color: var(--color-primary-dark) !important;
}

@media (max-width: 800px) {
  .booking-body {
    flex-direction: column;
  }
}
</style>