<template>
  <div class="booking-row">
    <el-tag :type="statusType" effect="light" round>{{ statusText }}</el-tag>

    <el-button
      v-if="booking.status === 'pending'"
      size="small"
      class="action-btn"
      @click="confirm"
    >
      确认
    </el-button>
    <el-button
      v-if="booking.status === 'confirmed'"
      size="small"
      class="action-btn"
      @click="startWork"
    >
      开始服务
    </el-button>
    <el-button
      v-if="booking.status === 'in_progress'"
      size="small"
      class="action-btn"
      @click="complete"
    >
      完成
    </el-button>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  booking: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['update-status']);

const statusMap = {
  unassigned: { text: '待接单', type: 'info' },
  pending: { text: '待确认', type: 'warning' },
  confirmed: { text: '已确认', type: 'primary' },
  in_progress: { text: '进行中', type: 'success' },
  completed: { text: '已完成', type: 'success' }
}

const statusText = computed(() => statusMap[props.booking.status]?.text || props.booking.status);
const statusType = computed(() => statusMap[props.booking.status]?.type || 'info');

function confirm() {
  emit('update-status', { id: props.booking.id, status: 'confirmed' })
}
function startWork() {
  emit('update-status', { id: props.booking.id, status: 'in_progress' })
}
function complete() {
  emit('update-status', { id: props.booking.id, status: 'completed' })
}
</script>

<style scoped>
.booking-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.action-btn {
  background: transparent !important;
  border: 1px solid var(--color-border) !important;
  color: var(--color-text-secondary) !important;
  font-size: 12px;
  transition: all 0.2s ease;
}

.action-btn:hover {
  border-color: var(--color-primary) !important;
  color: var(--color-primary-dark) !important;
}
</style>