<template>
  <v-row>
    <v-col v-for="col in columns" :key="col.status.id" cols="12" md="4" lg="3">
      <v-card class="kanban-column">
        <v-card-title class="text-subtitle-1">{{ col.status.name }}</v-card-title>
        <v-card-text
          class="kanban-drop-zone"
          @dragover.prevent="onDragOver($event, col.status.id)"
          @drop="onDrop($event, col.status.id)"
          @dragleave="dragOverId = null"
        >
          <KanbanCard
            v-for="issue in col.issues"
            :key="issue.id"
            :issue="issue"
            @dragstart="onCardDragStart"
            @dragend="onCardDragEnd"
          />
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import KanbanCard from './KanbanCard.vue'
import { fetchStatuses, fetchIssues, updateIssue } from '../IssueService.js'

const props = defineProps({
  projectId: { type: [String, Number], default: null },
})

const emit = defineEmits(['updated'])

const statuses = ref([])
const issuesByStatus = ref({})
const dragOverId = ref(null)

const columns = computed(() => {
  return statuses.value.map((status) => ({
    status,
    issues: issuesByStatus.value[status.id] || [],
  }))
})

async function loadStatuses() {
  statuses.value = await fetchStatuses()
}

async function loadIssues() {
  const params = { limit: 500 }
  if (props.projectId) params.project_id = props.projectId
  const data = await fetchIssues(params)
  const byStatus = {}
  for (const s of statuses.value) {
    byStatus[s.id] = []
  }
  for (const issue of data.issues || []) {
    const sid = issue.status?.id
    if (sid != null) {
      if (!byStatus[sid]) byStatus[sid] = []
      byStatus[sid].push(issue)
    }
  }
  issuesByStatus.value = byStatus
}

async function load() {
  await loadStatuses()
  await loadIssues()
}

function onDragOver(e, statusId) {
  dragOverId.value = statusId
}

function onCardDragStart() {
  //
}

function onCardDragEnd() {
  //
}

async function onDrop(e, newStatusId) {
  dragOverId.value = null
  let payload
  try {
    payload = JSON.parse(e.dataTransfer.getData('application/json'))
  } catch {
    return
  }
  const issueId = payload.id
  if (!issueId) return
  try {
    await updateIssue(issueId, { issue: { status_id: newStatusId } })
    await loadIssues()
    emit('updated')
  } catch {
    //
  }
}

watch(
  () => props.projectId,
  () => load(),
  { immediate: true }
)
</script>

<style scoped>
.kanban-drop-zone {
  min-height: 120px;
}
.cursor-move {
  cursor: move;
}
</style>
