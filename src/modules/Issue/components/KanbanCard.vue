<template>
  <v-card
    class="mb-2 cursor-move"
    draggable="true"
    @dragstart="onDragStart"
    @dragend="onDragEnd"
  >
    <v-card-title class="text-body-2 py-2">
      <router-link :to="{ name: 'IssueDetail', params: { id: issue.id } }" class="text-decoration-none">
        #{{ issue.id }} {{ issue.subject }}
      </router-link>
    </v-card-title>
    <v-card-subtitle v-if="issue.priority" class="text-caption py-0">
      {{ issue.priority.name }}
    </v-card-subtitle>
  </v-card>
</template>

<script setup>
const props = defineProps({
  issue: { type: Object, required: true },
})

const emit = defineEmits(['dragstart', 'dragend'])

function onDragStart(e) {
  e.dataTransfer.setData('application/json', JSON.stringify({ id: props.issue.id }))
  e.dataTransfer.effectAllowed = 'move'
  emit('dragstart', props.issue)
}

function onDragEnd() {
  emit('dragend')
}
</script>
