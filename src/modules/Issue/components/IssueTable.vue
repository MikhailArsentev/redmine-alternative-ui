<template>
  <v-data-table-server
    v-model:page="page"
    v-model:items-per-page="itemsPerPage"
    :headers="headers"
    :items="items"
    :items-length="totalCount"
    :loading="loading"
    item-value="id"
    @update:options="onOptionsUpdate"
  >
    <template #item.subject="{ item }">
      <router-link :to="{ name: 'IssueDetail', params: { id: item.id } }">
        #{{ item.id }} {{ item.subject }}
      </router-link>
    </template>
    <template #item.status="{ item }">
      {{ item.status?.name ?? '-' }}
    </template>
    <template #item.tracker="{ item }">
      {{ item.tracker?.name ?? '-' }}
    </template>
    <template #item.priority="{ item }">
      {{ item.priority?.name ?? '-' }}
    </template>
    <template #item.assigned_to="{ item }">
      {{ item.assigned_to?.name ?? '-' }}
    </template>
    <template #item.project="{ item }">
      {{ item.project?.name ?? '-' }}
    </template>
    <template #item.updated_on="{ item }">
      {{ formatDate(item.updated_on) }}
    </template>
    <template #item.actions="{ item }">
      <v-btn
        icon="mdi-pencil"
        variant="text"
        size="small"
        @click="$emit('edit', item)"
      />
      <v-btn
        icon="mdi-delete"
        variant="text"
        size="small"
        color="error"
        @click="$emit('delete', item)"
      />
    </template>
  </v-data-table-server>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { fetchIssues } from '../IssueService.js'

const props = defineProps({
  projectId: { type: [String, Number], default: null },
  filters: { type: Object, default: () => ({}) },
})

defineEmits(['edit', 'delete'])

const headers = [
  { title: 'ID', key: 'id', sortable: true, width: '80px' },
  { title: 'Тема', key: 'subject', sortable: true, width: '35%' },
  { title: 'Статус', key: 'status', sortable: true },
  { title: 'Трекер', key: 'tracker', sortable: true },
  { title: 'Приоритет', key: 'priority', sortable: true },
  { title: 'Исполнитель', key: 'assigned_to', sortable: true },
  { title: 'Проект', key: 'project', sortable: true },
  { title: 'Обновлено', key: 'updated_on', sortable: true },
  { title: '', key: 'actions', sortable: false, width: '100px' },
]

const items = ref([])
const totalCount = ref(0)
const loading = ref(false)
const itemsPerPage = ref(10)
const page = ref(1)
const sortBy = ref([])

function buildParams() {
  const params = {
    offset: (page.value - 1) * itemsPerPage.value,
    limit: itemsPerPage.value,
    ...props.filters,
  }
  Object.keys(params).forEach((k) => {
    if (params[k] === '' || params[k] == null) delete params[k]
  })
  if (props.projectId) params.project_id = props.projectId
  if (sortBy.value.length && sortBy.value[0]) {
    const { key, order } = sortBy.value[0]
    const dir = order === 'desc' ? 'desc' : 'asc'
    params.sort = `${key}:${dir}`
  }
  return params
}

function formatDate(s) {
  if (!s) return '-'
  try {
    return new Date(s).toLocaleString()
  } catch {
    return s
  }
}

async function load() {
  loading.value = true
  try {
    const data = await fetchIssues(buildParams())
    items.value = data.issues || []
    totalCount.value = data.total_count ?? 0
  } finally {
    loading.value = false
  }
}

function onOptionsUpdate({ page: p, itemsPerPage: ipp, sortBy: sb }) {
  page.value = p
  itemsPerPage.value = ipp
  sortBy.value = sb || []
  load()
}

watch(
  () => [props.filters, props.projectId],
  () => load(),
  { deep: true }
)

watch(
  () => props.projectId,
  () => { page.value = 1 }
)

onMounted(() => {
  load()
})
</script>
