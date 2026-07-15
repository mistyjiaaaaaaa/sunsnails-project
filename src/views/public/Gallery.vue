<template>
  <div class="gallery">

    <!-- 页面标题区 -->
    <section class="gallery-hero">
      <p class="section-eyebrow">SIGNATURE COLLECTION</p>
      <h1>作品集画廊</h1>
      <p class="section-desc">探索每一份指尖上的艺术，找到属于你的风格</p>
    </section>

    <!-- 筛选与排序 -->
    <section class="filter-section">
      <div class="filter-group">
        <span class="filter-label">颜色</span>
        <div class="filter-options">
          <button
            v-for="c in ['all', 'nude', 'white', 'red', 'pink']"
            :key="c"
            class="filter-pill"
            :class="{ active: selectedColor === c }"
            @click="selectedColor = c"
          >
            {{ c }}
          </button>
        </div>
      </div>

      <div class="filter-group">
        <span class="filter-label">长度</span>
        <div class="filter-options">
          <button
            v-for="l in ['all', 'short', 'long']"
            :key="l"
            class="filter-pill"
            :class="{ active: selectedLength === l }"
            @click="selectedLength = l"
          >
            {{ l }}
          </button>
        </div>
      </div>

      <div class="filter-group">
        <span class="filter-label">排序</span>
        <div class="filter-options">
          <button
            class="filter-pill"
            :class="{ active: sortOrder === 'asc' }"
            @click="sortOrder = 'asc'"
          >
            价格 ↑
          </button>
          <button
            class="filter-pill"
            :class="{ active: sortOrder === 'desc' }"
            @click="sortOrder = 'desc'"
          >
            价格 ↓
          </button>
        </div>
      </div>
    </section>

    <!-- 作品网格 -->
    <div class="work-grid">
      <WorkCard
        v-for="item in pagedWorks"
        :key="item.id"
        :work="item"
      />
    </div>

    <!-- 分页 -->
    <div class="pagination-wrap">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="pageSize"
        :total="sortedWorks.length"
        layout="prev, pager, next"
      />
    </div>

  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import WorkCard from '@/components/public/WorkCard.vue'
import worksData from '@/api/mock/worksData.js'

const works = worksData;
const selectedColor = ref('all');
const selectedLength = ref('all');
const sortOrder = ref('asc');
const currentPage = ref(1);
const pageSize = ref(3);

const filteredWorks = computed(() => {
  return works.filter(item => {
    const colorMatch = selectedColor.value === 'all' || item.color === selectedColor.value;
    const lengthMatch = selectedLength.value === 'all' || item.length === selectedLength.value;
    return colorMatch && lengthMatch;
  })
});

const sortedWorks = computed(() => {
  const copy = [...filteredWorks.value];
  return copy.sort((a, b) => {
    if (sortOrder.value === 'asc') {
      return a.price - b.price;
    } else {
      return b.price - a.price;
    }
  })
});

const pagedWorks = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return sortedWorks.value.slice(start, end);
})

watch([selectedColor, selectedLength, sortOrder], () => {
  currentPage.value = 1
})
</script>

<style scoped>
.gallery {
  background: var(--color-bg);
  padding-bottom: var(--spacing-xl);
}

/* ---------------- 标题区 ---------------- */
.gallery-hero {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  padding: 80px var(--spacing-md) 60px;
}

.section-eyebrow {
  font-size: 12px;
  letter-spacing: .45em;
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
}

.gallery-hero h1 {
  font-family: "Cormorant Garamond", "Source Han Serif SC", "Songti SC", serif;
  font-size: 42px;
  font-weight: 500;
  letter-spacing: .08em;
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

.section-desc {
  color: var(--color-text-secondary);
  font-size: 15px;
  line-height: 1.8;
}

/* ---------------- 筛选区 ---------------- */
.filter-section {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 var(--spacing-md) var(--spacing-lg);
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-lg);
  justify-content: center;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: var(--spacing-lg);
}

.filter-group {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.filter-label {
  font-size: 13px;
  color: var(--color-text-light);
  letter-spacing: .1em;
  white-space: nowrap;
}

.filter-options {
  display: flex;
  gap: 8px;
}

.filter-pill {
  padding: 8px 20px;
  font-size: 13px;
  letter-spacing: .05em;
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.filter-pill:hover {
  border-color: var(--color-primary);
  color: var(--color-primary-dark);
}

.filter-pill.active {
  background: var(--color-text);
  border-color: var(--color-text);
  color: #fff;
}

/* ---------------- 作品网格 ---------------- */
.work-grid {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 36px;
}

/* ---------------- 分页 ---------------- */
.pagination-wrap {
  display: flex;
  justify-content: center;
  margin-top: var(--spacing-xl);
}

:deep(.el-pagination.is-background .el-pager li.is-active) {
  background-color: var(--color-text) !important;
}

@media (max-width: 720px) {
  .filter-section {
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-md);
  }
}
</style>