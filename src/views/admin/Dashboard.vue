<template>
  <div class="dashboard">
    <section class="dashboard-hero">
      <p class="section-eyebrow">OVERVIEW</p>
      <h1>数据看板</h1>
    </section>

    <!-- 统计卡片 -->
    <div class="stat-cards">
      <div class="stat-card">
        <p class="stat-label">预约总数</p>
        <p class="stat-value">{{ bookings.length }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">待接单</p>
        <p class="stat-value">{{ unassignedCount }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">作品总数</p>
        <p class="stat-value">{{ myWorks.length }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">本月预估收入</p>
        <p class="stat-value">¥{{ estimatedRevenue }}</p>
      </div>
    </div>

    <!-- 图表区域 -->
    <div class="chart-card">
      <p class="card-label">预约状态分布</p>
      <div ref="chartRef" class="chart-container"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { getBookings } from '@/api/bookings';
import { getWorkByArtist } from '@/api/works';
import { currentArtist } from '@/store/auth.js';
import * as echarts from 'echarts';

const bookings = ref([]);
const myWorks = ref([]);
const chartRef = ref(null);

onMounted(async () => {
  bookings.value = await getBookings();
  myWorks.value = await getWorkByArtist(currentArtist.value.id);
  renderChart();
});

const statusMap = {
  unassigned: '待接单',
  pending: '待确认',
  confirmed: '已确认',
  in_progress: '进行中',
  completed: '已完成'
}

const unassignedCount = computed(() => {
  return bookings.value.filter(b => b.status === 'unassigned').length
})

const estimatedRevenue = computed(() => {
  const confirmedBookings = bookings.value.filter(b =>
    ['confirmed', 'in_progress', 'completed'].includes(b.status)
  )
  return confirmedBookings.reduce((sum, b) => {
    const work = myWorks.value.find(w => w.id === b.workId)
    return sum + (work ? work.price : 150)
  }, 0)
})

function getStatusStats() {
  const counts = {}
  bookings.value.forEach(b => {
    counts[b.status] = (counts[b.status] || 0) + 1
  })
  return Object.keys(counts).map(status => ({
    name: statusMap[status] || status,
    value: counts[status]
  }))
}

function renderChart() {
  const chart = echarts.init(chartRef.value);
  chart.setOption({
    color: ['#bfa37a', '#232323', '#d9c9a8', '#8a7f7c', '#e0b589'],
    tooltip: { trigger: 'item' },
    legend: {
      bottom: 0,
      textStyle: { color: '#777' }
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '65%'],
        center: ['50%', '45%'],
        itemStyle: {
          borderRadius: 6,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          color: '#232323',
          fontSize: 13
        },
        data: getStatusStats()
      }
    ]
  })
}
</script>

<style scoped>
.dashboard-hero {
  margin-bottom: var(--spacing-lg);
}

.section-eyebrow {
  font-size: 12px;
  letter-spacing: .3em;
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: var(--spacing-xs);
}

.dashboard-hero h1 {
  font-family: "Cormorant Garamond", "Source Han Serif SC", "Songti SC", serif;
  font-size: 30px;
  font-weight: 500;
  color: var(--color-text);
}

/* 统计卡片 */
.stat-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.stat-card {
  background: var(--color-bg-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
}

.stat-label {
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xs);
}

.stat-value {
  font-size: 28px;
  font-weight: 600;
  color: var(--color-text);
}

/* 图表卡片 */
.chart-card {
  background: var(--color-bg-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--spacing-lg);
}

.card-label {
  font-size: 14px;
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
}

.chart-container {
  width: 100%;
  height: 400px;
}
</style>