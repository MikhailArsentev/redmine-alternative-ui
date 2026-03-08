<template>
  <v-container>
    <v-row v-if="project">
      <v-col cols="12">
        <h1 class="text-h4 mb-4">{{ project.name }}</h1>
        <IssueFilters v-model="filters" />
        <IssueTable :project-id="projectId" :filters="filters" />
      </v-col>
    </v-row>
    <v-row v-else-if="loading">
      <v-col cols="12"><v-progress-circular indeterminate /></v-col>
    </v-row>
    <v-row v-else>
      <v-col cols="12"><v-alert type="error">Проект не найден</v-alert></v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fetchProject } from '../ProjectService.js'
import IssueFilters from '@/modules/Issue/components/IssueFilters.vue'
import IssueTable from '@/modules/Issue/components/IssueTable.vue'

const route = useRoute()
const project = ref(null)
const loading = ref(true)
const filters = ref({
  status_id: '',
  tracker_id: '',
  priority_id: '',
})

const projectId = computed(() => route.params.id)

async function load() {
  if (!projectId.value) return
  loading.value = true
  try {
    project.value = await fetchProject(projectId.value)
  } catch {
    project.value = null
  } finally {
    loading.value = false
  }
}

watch(projectId, load, { immediate: true })
</script>
