<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title class="text-h5">Вход</v-card-title>
          <v-card-subtitle>Сначала настройте домен и API-ключ в настройках</v-card-subtitle>
          <v-card-text>
            <v-alert v-if="error" type="error" class="mb-4" closable>{{ error }}</v-alert>
            <p class="text-body-2">
              Укажите домен Redmine и API-ключ в
              <router-link :to="{ name: 'Settings' }">настройках</router-link>
              — после сохранения вы будете авторизованы.
            </p>
          </v-card-text>
          <v-card-actions>
            <v-btn variant="text" :loading="verifying" @click="verify">Проверить подключение</v-btn>
            <v-spacer />
            <v-btn :to="{ name: 'Settings' }" color="primary">Перейти в настройки</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { getCurrentUser } from '../AuthService.js'
import { normalizeApiError } from '@/AppService.js'

const error = ref('')
const verifying = ref(false)

async function verify() {
  error.value = ''
  verifying.value = true
  try {
    await getCurrentUser()
    error.value = ''
  } catch (err) {
    error.value = normalizeApiError(err).message
  } finally {
    verifying.value = false
  }
}
</script>
