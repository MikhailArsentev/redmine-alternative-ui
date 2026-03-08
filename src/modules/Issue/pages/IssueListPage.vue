<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <div class="d-flex align-center mb-4">
          <h1 class="text-h4">Задачи</h1>
          <v-btn class="ml-4" color="primary" @click="openCreate">Создать задачу</v-btn>
        </div>
        <IssueFilters v-model="filters" />
        <IssueTable
          :key="tableKey"
          :project-id="projectId"
          :filters="filters"
          @edit="openEdit"
          @delete="confirmDelete"
        />
        <IssueForm
          v-model="formOpen"
          :issue="editingIssue"
          :project-id="projectId"
          @saved="onSaved"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import IssueFilters from '../components/IssueFilters.vue'
import IssueTable from '../components/IssueTable.vue'
import IssueForm from '../components/IssueForm.vue'
import { deleteIssue } from '../IssueService.js'
import { normalizeApiError } from '@/AppService.js'

const props = defineProps({
  projectId: { type: [String, Number], default: null },
})

const filters = ref({
  status_id: '',
  tracker_id: '',
  priority_id: '',
})

const formOpen = ref(false)
const editingIssue = ref(null)
const tableKey = ref(0)

const projectId = computed(() => props.projectId ?? null)

function openCreate() {
  editingIssue.value = null
  formOpen.value = true
}

function openEdit(issue) {
  editingIssue.value = issue
  formOpen.value = true
}

function onSaved() {
  editingIssue.value = null
  formOpen.value = false
  tableKey.value += 1
}

async function confirmDelete(issue) {
  if (!confirm(`Удалить задачу #${issue.id}?`)) return
  try {
    await deleteIssue(issue.id)
    tableKey.value += 1
  } catch (err) {
    alert(normalizeApiError(err).message)
  }
}
</script>
