<template>
  <div class="order-hall">
    <section class="page-hero">
      <p class="section-eyebrow">ORDER HALL</p>
      <h1>接单大厅</h1>
      <p class="section-desc">这里是待接单的自定义预约，先到先得</p>
    </section>

    <div v-if="bookings.length === 0" class="empty-state">
      暂无待接单的预约，稍后再来看看吧
    </div>

    <div v-else class="table-card">
      <el-table :data="bookings" :header-cell-style="headerStyle">
        <el-table-column prop="customerName" label="顾客姓名" />
        <el-table-column prop="phone" label="电话" />
        <el-table-column prop="date" label="日期" />
        <el-table-column prop="time" label="时间" />
        <el-table-column label="接单" min-width="260">
          <template #default="{ row }">
            <OrderCard :booking="row" @confirm-order="handleConfirmOrder"/>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getBookings, assignBooking, getUnassignedBookings } from '@/api/bookings';
import { currentArtist } from '@/store/auth';
import OrderCard from '@/components/admin/OrderCard.vue';
import { ElMessage } from 'element-plus';

const bookings = ref([]);

onMounted(async () => {
  bookings.value = await getUnassignedBookings();
});

async function handleConfirmOrder(bookingId) {
  await assignBooking(bookingId, currentArtist.value.id);
  ElMessage.success('接单成功！');
  bookings.value = await getUnassignedBookings();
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
  margin-bottom: var(--spacing-xs);
}

.section-desc {
  font-size: 14px;
  color: var(--color-text-secondary);
}

.table-card {
  background: var(--color-bg-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-xl);
  color: var(--color-text-light);
  background: var(--color-bg-white);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
}
</style>