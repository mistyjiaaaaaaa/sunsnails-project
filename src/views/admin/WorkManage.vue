<template>
  <div class="work-manage">
    <section class="page-hero">
      <div class="hero-text">
        <p class="section-eyebrow">MY WORKS</p>
        <h1>作品管理</h1>
      </div>
      <button class="add-btn" @click="openCreateDialog">+ 新增作品</button>
    </section>

    <div class="table-card">
      <el-table :data="myWorks" :header-cell-style="headerStyle">
        <el-table-column label="图片" width="100">
          <template #default="{ row }">
            <img :src="row.image" class="thumb" />
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="price" label="价格">
          <template #default="{ row }">¥{{ row.price }}</template>
        </el-table-column>
        <el-table-column prop="color" label="颜色" />
        <el-table-column prop="length" label="长度" />
        <el-table-column label="操作" min-width="140">
          <template #default="{ row }">
            <button class="link-btn" @click="openEditDialog(row)">编辑</button>
            <button class="link-btn danger" @click="handleDelete(row.id)">删除</button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="isEditing ? '编辑作品' : '新增作品'" width="440px">
      <el-form :model="formData" label-position="top">
        <el-form-item label="标题">
          <el-input v-model="formData.title" />
        </el-form-item>
        <el-form-item label="价格">
          <el-input-number v-model="formData.price" :min="0" style="width: 100%" />
        </el-form-item>
        <div class="form-row">
          <el-form-item label="颜色">
            <el-select v-model="formData.color" style="width: 100%">
              <el-option label="nude" value="nude" />
              <el-option label="white" value="white" />
              <el-option label="red" value="red" />
              <el-option label="pink" value="pink" />
            </el-select>
          </el-form-item>
          <el-form-item label="长度">
            <el-select v-model="formData.length" style="width: 100%">
              <el-option label="short" value="short" />
              <el-option label="long" value="long" />
            </el-select>
          </el-form-item>
        </div>
        <el-form-item label="图片">
          <label class="upload-btn">
            <input type="file" accept="image/*" @change="handleFileChange" hidden />
            <span v-if="!formData.image">+ 上传图片</span>
            <img v-else :src="formData.image" class="upload-preview" />
          </label>
        </el-form-item>
      </el-form>
      <template #footer>
        <button class="footer-btn cancel" @click="dialogVisible = false">取消</button>
        <button class="footer-btn confirm" @click="handleSubmit">保存</button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getWorkByArtist, deleteWork, updateWork, createWork } from '@/api/works';
import { uploadImage } from '@/api/upload.js';
import { currentArtist } from '@/store/auth';
import { ElMessage, ElMessageBox } from 'element-plus';

const myWorks = ref([]);
const dialogVisible = ref(false);
const isEditing = ref(false);
const editingId = ref(null);

const formData = ref({
  title: '',
  price: 0,
  color: 'nude',
  length: 'short',
  image: ''
});

async function loadWorks() {
  myWorks.value = await getWorkByArtist(currentArtist.value.id);
}
onMounted(loadWorks);

function resetForm() {
  formData.value = {
    title: '',
    price: 0,
    color: 'nude',
    length: 'short',
    image: ''
  }
}

function openCreateDialog() {
  isEditing.value = false;
  editingId.value = null;
  resetForm();
  dialogVisible.value = true;
}

function openEditDialog(row) {
  isEditing.value = true;
  editingId.value = row.id;
  formData.value = {
    title: row.title,
    price: row.price,
    color: row.color,
    length: row.length,
    image: row.image
  };
  dialogVisible.value = true;
}

async function handleFileChange(e) {
  const file = e.target.files[0];
  if (!file) return;
  formData.value.image = await uploadImage(file);
}

async function handleSubmit() {
  if (isEditing.value) {
    await updateWork(editingId.value, formData.value);
    ElMessage.success('修改成功');
  } else {
    await createWork({ ...formData.value, artistId: currentArtist.value.id });
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false;
  loadWorks()
}

async function handleDelete(id) {
  await ElMessageBox.confirm('确定要删除这个作品吗？', '提示', { type: 'warning' });
  await deleteWork(id);
  ElMessage.success('删除成功！');
  loadWorks();
}

const headerStyle = {
  background: 'var(--color-bg)',
  color: 'var(--color-text-secondary)',
  fontWeight: '500',
  fontSize: '13px'
}
</script>

<style scoped>
.page-hero {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: var(--spacing-lg);
}

.section-eyebrow {
  font-size: 12px;
  letter-spacing: .3em;
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: var(--spacing-xs);
}

.hero-text h1 {
  font-family: "Cormorant Garamond", "Source Han Serif SC", "Songti SC", serif;
  font-size: 30px;
  font-weight: 500;
  color: var(--color-text);
}

.add-btn {
  background: var(--color-text);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  padding: 10px 22px;
  font-size: 13px;
  letter-spacing: .05em;
  cursor: pointer;
  transition: all 0.25s ease;
}

.add-btn:hover {
  background: var(--color-primary-dark);
}

.table-card {
  background: var(--color-bg-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
}

.thumb {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: var(--radius-sm);
}

.link-btn {
  background: none;
  border: none;
  color: var(--color-text-secondary);
  font-size: 13px;
  cursor: pointer;
  margin-right: 12px;
  transition: color 0.2s ease;
}

.link-btn:hover {
  color: var(--color-primary-dark);
}

.link-btn.danger:hover {
  color: var(--color-danger);
}

.form-row {
  display: flex;
  gap: var(--spacing-sm);
}

.form-row .el-form-item {
  flex: 1;
}

.upload-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 120px;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-light);
  font-size: 13px;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.25s ease;
}

.upload-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary-dark);
}

.upload-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.footer-btn {
  border: none;
  border-radius: var(--radius-sm);
  padding: 10px 24px;
  font-size: 13px;
  letter-spacing: .05em;
  cursor: pointer;
  margin-left: 8px;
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