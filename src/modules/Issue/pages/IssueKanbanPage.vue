<template>
  <v-container>
    <h1 class="text-h4 mb-4">Канбан</h1>
    <KanbanBoard :project-id="projectId" />
  </v-container>
</template>

<script setup>
import { computed } from 'vue'
import KanbanBoard from '../components/KanbanBoard.vue'

const props = defineProps({
  projectId: { type: [String, Number], default: null },
})

const projectId = computed(() => props.projectId ?? null)
</script>
