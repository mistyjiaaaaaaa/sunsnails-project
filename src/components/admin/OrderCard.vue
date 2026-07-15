<template>
  <div class="order-card">
    <div v-if="booking.description" class="order-desc">
      {{ booking.description }}
    </div>
    <button class="grab-btn" @click="confirm">
      立即接单
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  booking: {
    type: Object,
    required: true
  }
});
const emit = defineEmits(['confirm-order']);
function confirm() {
  emit('confirm-order', props.booking.id);
}
</script>

<style scoped>
.order-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.order-desc {
  font-size: 12px;
  color: var(--color-text-light);
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.grab-btn {
  background: var(--color-text);
  color: #fff;
  border: none;
  border-radius: 999px;
  padding: 8px 20px;
  font-size: 13px;
  letter-spacing: .05em;
  cursor: pointer;
  transition: all 0.25s ease;
  white-space: nowrap;
}

.grab-btn:hover {
  background: var(--color-primary-dark);
  transform: translateY(-1px);
}
</style>