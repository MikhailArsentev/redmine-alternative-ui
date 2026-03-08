<template>
  <v-dialog v-model="visible" max-width="600" persistent @after-leave="reset">
    <v-card>
      <v-card-title>{{ issueId ? 'Редактировать задачу' : 'Новая задача' }}</v-card-title>
      <v-card-text>
        <v-text-field
          v-model="form.subject"
          label="Тема"
          required
          class="mt-2"
        />
        <v-textarea
          v-model="form.description"
          label="Описание"
          rows="3"
          class="mt-2"
        />
        <v-select
          v-model="form.status_id"
          :items="statusOptions"
          item-title="name"
          item-value="id"
          label="Статус"
          clearable
          class="mt-2"
        />
        <v-select
          v-model="form.tracker_id"
          :items="trackerOptions"
          item-title="name"
          item-value="id"
          label="Трекер"
          clearable
          class="mt-2"
        />
        <v-select
          v-model="form.priority_id"
          :items="priorityOptions"
          item-title="name"
          item-value="id"
          label="Приоритет"
          clearable
          class="mt-2"
        />
        <v-select
          v-if="!projectId"
          v-model="form.project_id"
          :items="projectOptions"
          item-title="name"
          item-value="id"
          label="Проект"
          required
          class="mt-2"
        />
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="visible = false">Отмена</v-btn>
        <v-btn color="primary" :loading="saving" @click="submit">Сохранить</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { fetchStatuses, fetchTrackers, fetchPriorities, createIssue, updateIssue } from '../IssueService.js'
import api from '@/api.js'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  issue: { type: Object, default: null },
  projectId: { type: [String, Number], default: null },
})

const emit = defineEmits(['update:modelValue', 'saved'])

const visible = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v),
})

const issueId = computed(() => props.issue?.id ?? null)

const form = ref({
  subject: '',
  description: '',
  status_id: null,
  tracker_id: null,
  priority_id: null,
  project_id: null,
})

const statusOptions = ref([])
const trackerOptions = ref([])
const priorityOptions = ref([])
const projectOptions = ref([])
const saving = ref(false)

watch(
  () => props.issue,
  (issue) => {
    if (issue) {
      form.value = {
        subject: issue.subject ?? '',
        description: issue.description ?? '',
        status_id: issue.status?.id ?? null,
        tracker_id: issue.tracker?.id ?? null,
        priority_id: issue.priority?.id ?? null,
        project_id: issue.project?.id ?? props.projectId ?? null,
      }
    } else {
      form.value = {
        subject: '',
        description: '',
        status_id: null,
        tracker_id: null,
        priority_id: null,
        project_id: props.projectId ?? null,
      }
    }
  },
  { immediate: true }
)

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      const [statuses, trackers, priorities] = await Promise.all([
        fetchStatuses(),
        fetchTrackers(),
        fetchPriorities(),
      ])
      statusOptions.value = statuses
      trackerOptions.value = trackers
      priorityOptions.value = priorities
      const { data: projectsData } = await api.get('/projects.json', { params: { limit: 500 } })
      projectOptions.value = projectsData.projects || []
      if (props.issue) {
        form.value.status_id = props.issue.status?.id ?? null
        form.value.tracker_id = props.issue.tracker?.id ?? null
        form.value.priority_id = props.issue.priority?.id ?? null
        form.value.project_id = props.issue.project?.id ?? props.projectId ?? null
      } else {
        form.value.project_id = props.projectId ?? null
      }
    }
  }
)

function reset() {
  form.value = {
    subject: '',
    description: '',
    status_id: null,
    tracker_id: null,
    priority_id: null,
    project_id: props.projectId ?? null,
  }
}

async function submit() {
  if (!form.value.subject?.trim()) return
  saving.value = true
  try {
    const payload = {
      issue: {
        subject: form.value.subject.trim(),
        description: form.value.description?.trim() || undefined,
        status_id: form.value.status_id || undefined,
        tracker_id: form.value.tracker_id || undefined,
        priority_id: form.value.priority_id || undefined,
        project_id: form.value.project_id || undefined,
      },
    }
    if (issueId.value) {
      await updateIssue(issueId.value, payload)
    } else {
      if (!payload.issue.project_id) return
      await createIssue(payload)
    }
    visible.value = false
    emit('saved')
  } finally {
    saving.value = false
  }
}
</script>
