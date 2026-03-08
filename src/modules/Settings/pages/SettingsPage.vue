<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title class="text-h5">Настройки</v-card-title>
          <v-card-subtitle>Домен Redmine и API-ключ для доступа к API</v-card-subtitle>
          <v-card-text>
            <v-text-field
              v-model="domain"
              label="Домен Redmine"
              placeholder="https://redmine.example.com"
              hint="Базовый URL вашего Redmine (без слэша в конце)"
              persistent-hint
              class="mt-2"
            />
            <v-text-field
              v-model="apiKey"
              label="API-ключ"
              type="password"
              placeholder="Ваш API-ключ из учётной записи Redmine"
              hint="Мой аккаунт → Правая колонка → API-ключ доступа"
              persistent-hint
              class="mt-2"
            />
          </v-card-text>
          <v-card-actions>
            <v-spacer />
            <v-btn color="primary" @click="save">Сохранить</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getDomain, setDomain, getApiKey, setApiKey } from '../SettingsService.js'

const router = useRouter()
const domain = ref('')
const apiKey = ref('')

onMounted(() => {
  domain.value = getDomain()
  apiKey.value = getApiKey()
})

function save() {
  setDomain(domain.value)
  setApiKey(apiKey.value)
  router.push({ name: 'Home' })
}
</script>
