<template>
  <v-container v-if="issue">
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title class="d-flex align-center">
            <span>#{{ issue.id }} {{ issue.subject }}</span>
            <v-spacer />
            <v-btn variant="text" icon="mdi-pencil" @click="openEdit" />
          </v-card-title>
          <v-card-subtitle>
            {{ issue.tracker?.name }} · {{ issue.status?.name }} · {{ issue.priority?.name }}
            <span v-if="issue.assigned_to"> · {{ issue.assigned_to.name }}</span>
          </v-card-subtitle>
          <v-card-text>
            <div v-if="issue.description" class="mb-4">
              <h3 class="text-subtitle-1 mb-2">Описание</h3>
              <div class="text-body-2" v-html="descriptionHtml" />
            </div>
            <div v-if="issue.journals?.length" class="mt-4">
              <h3 class="text-subtitle-1 mb-2">История изменений</h3>
              <v-timeline side="end" density="compact">
                <v-timeline-item
                  v-for="j in issue.journals"
                  :key="j.id"
                  :dot-color="j.user ? 'primary' : 'grey'"
                >
                  <div class="text-caption text-medium-emphasis">
                    {{ formatDate(j.created_on) }}
                    <span v-if="j.user"> · {{ j.user.name }}</span>
                  </div>
                  <div v-if="j.notes" class="text-body-2 mt-1">{{ j.notes }}</div>
                </v-timeline-item>
              </v-timeline>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    <IssueForm
      v-model="formOpen"
      :issue="issue"
      @saved="onSaved"
    />
  </v-container>
  <v-container v-else-if="loading">
    <v-progress-circular indeterminate />
  </v-container>
  <v-container v-else>
    <v-alert type="error">Задача не найдена</v-alert>
  </v-container>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fetchIssue } from '../IssueService.js'
import IssueForm from '../components/IssueForm.vue'
import { rewriteDescriptionImages } from '@/AppService.js'

const route = useRoute()
const issue = ref(null)
const loading = ref(true)
const formOpen = ref(false)

const id = computed(() => route.params.id)

const descriptionHtml = computed(() => {
  const d = issue.value?.description
  if (!d) return ''
  const withBr = d.replace(/\n/g, '<br>')
  return rewriteDescriptionImages(withBr)
})

function formatDate(s) {
  if (!s) return ''
  try {
    return new Date(s).toLocaleString()
  } catch {
    return s
  }
}

async function load() {
  if (!id.value) return
  loading.value = true
  try {
    issue.value = await fetchIssue(id.value)
  } catch {
    issue.value = null
  } finally {
    loading.value = false
  }
}

function openEdit() {
  formOpen.value = true
}

function onSaved() {
  formOpen.value = false
  load()
}

watch(id, load, { immediate: true })
</script>
