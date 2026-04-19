<script setup lang="ts">
defineProps<{
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
}>()

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()
</script>

<template>
  <Teleport to="body">
    <div class="dialog-backdrop" @click.self="emit('cancel')">
      <div class="dialog" role="dialog" aria-modal="true">
        <h3 class="dialog__title">{{ title }}</h3>
        <p class="dialog__message">{{ message }}</p>
        <div class="dialog__actions">
          <button class="btn btn--ghost" @click="emit('cancel')">
            {{ cancelLabel ?? 'Cancel' }}
          </button>
          <button class="btn btn--danger" @click="emit('confirm')">
            {{ confirmLabel ?? 'Confirm' }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.dialog-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.dialog {
  background: var(--color-surface);
  border-radius: 10px;
  padding: 1.5rem;
  width: min(400px, 90vw);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.dialog__title {
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
}

.dialog__message {
  margin: 0 0 1.25rem;
  color: var(--color-muted);
  font-size: 0.9rem;
}

.dialog__actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}
</style>
