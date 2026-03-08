<template>
  <v-avatar :size="size" :color="color">
    <span v-if="nameInitial" class="text-body-2">{{ nameInitial }}</span>
    <v-icon v-else>mdi-account</v-icon>
  </v-avatar>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  user: { type: Object, default: null },
  name: { type: String, default: '' },
  size: { type: [Number, String], default: 32 },
  color: { type: String, default: 'primary' },
})

const nameInitial = computed(() => {
  const n = props.user?.firstname || props.user?.lastname || props.name || ''
  if (!n) return ''
  const parts = n.trim().split(/\s+/)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return n.slice(0, 2).toUpperCase()
})
</script>
