<template>
  <v-container>
    <h1 class="text-h4 mb-4">Проекты</h1>
    <v-row v-if="loading">
      <v-col cols="12"><v-progress-circular indeterminate /></v-col>
    </v-row>
    <v-row v-else>
      <v-col v-for="project in projects" :key="project.id" cols="12" sm="6" md="4">
        <ProjectCard :project="project" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import ProjectCard from '../components/ProjectCard.vue'
import { fetchProjects } from '../ProjectService.js'

const projects = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const data = await fetchProjects({ limit: 500 })
    projects.value = data.projects || []
  } finally {
    loading.value = false
  }
})
</script>
