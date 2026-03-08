<template>
  <v-card class="mb-4">
    <v-card-text>
      <v-row dense>
        <v-col cols="12" sm="6" md="3">
          <v-select
            v-model="filters.status_id"
            :items="statusOptions"
            item-title="name"
            item-value="id"
            label="Статус"
            clearable
            hide-details
            density="compact"
            @update:model-value="$emit('update:filters', filters)"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <v-select
            v-model="filters.tracker_id"
            :items="trackerOptions"
            item-title="name"
            item-value="id"
            label="Трекер"
            clearable
            hide-details
            density="compact"
            @update:model-value="$emit('update:filters', filters)"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <v-select
            v-model="filters.priority_id"
            :items="priorityOptions"
            item-title="name"
            item-value="id"
            label="Приоритет"
            clearable
            hide-details
            density="compact"
            @update:model-value="$emit('update:filters', filters)"
          />
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { fetchStatuses, fetchTrackers, fetchPriorities } from '../IssueService.js'

const props = defineProps({
  modelValue: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['update:modelValue', 'update:filters'])

const filters = ref({
  status_id: props.modelValue.status_id ?? '',
  tracker_id: props.modelValue.tracker_id ?? '',
  priority_id: props.modelValue.priority_id ?? '',
})

const statusOptions = ref([])
const trackerOptions = ref([])
const priorityOptions = ref([])

watch(
  () => props.modelValue,
  (v) => {
    if (v) {
      filters.value = {
        status_id: v.status_id ?? '',
        tracker_id: v.tracker_id ?? '',
        priority_id: v.priority_id ?? '',
      }
    }
  },
  { deep: true }
)

watch(
  filters,
  () => emit('update:modelValue', { ...filters.value }),
  { deep: true }
)

onMounted(async () => {
  const [statuses, trackers, priorities] = await Promise.all([
    fetchStatuses(),
    fetchTrackers(),
    fetchPriorities(),
  ])
  statusOptions.value = statuses
  trackerOptions.value = trackers
  priorityOptions.value = priorities
})
</script>
