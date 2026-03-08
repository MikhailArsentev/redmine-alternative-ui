<template>
  <v-card :to="{ name: 'ProjectDetail', params: { id: project.id } }">
    <v-card-title>{{ project.name }}</v-card-title>
    <v-card-subtitle v-if="project.description">{{ project.description }}</v-card-subtitle>
  </v-card>
</template>

<script setup>
defineProps({
  project: { type: Object, required: true },
})
</script>
