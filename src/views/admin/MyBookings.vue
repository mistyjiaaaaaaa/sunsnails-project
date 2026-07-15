<template>
  <div class="my-bookings">
    <section class="page-hero">
      <p class="section-eyebrow">MY SCHEDULE</p>
      <h1>我的预约</h1>
    </section>

    <div class="table-card">
      <el-table :data="bookings" :header-cell-style="headerStyle">
        <el-table-column prop="customerName" label="顾客姓名" />
        <el-table-column prop="phone" label="电话" />
        <el-table-column prop="date" label="日期" />
        <el-table-column prop="time" label="时间" />
        <el-table-column label="状态与操作" min-width="180">
          <template #default="{ row }">
            <BookingRow :booking="row" @update-status="handleUpdateStatus" />
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import BookingRow from '@/components/admin/BookingRow.vue';
import { getBookings, updateBookingStatus } from '@/api/bookings';

const bookings = ref([]);

onMounted(async () => {
  bookings.value = await getBookings();
});

async function handleUpdateStatus({ id, status }) {
  await updateBookingStatus(id, status);
  bookings.value = await getBookings();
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
}

.table-card {
  background: var(--color-bg-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
}
</style>