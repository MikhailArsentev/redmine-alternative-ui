<template>
  <v-app>
    <v-app-bar color="primary" prominent>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-app-bar-title>
        <router-link to="/" class="text-decoration-none text-inherit">Redmine Alternative UI</router-link>
      </v-app-bar-title>
    </v-app-bar>
    <v-navigation-drawer v-model="drawer" temporary>
      <v-list nav density="compact">
        <v-list-item :to="{ name: 'IssueList' }" prepend-icon="mdi-format-list-bulleted" title="Задачи" />
        <v-list-item :to="{ name: 'IssueKanban' }" prepend-icon="mdi-view-column" title="Канбан" />
        <v-divider />
        <v-list-item :to="{ name: 'Settings' }" prepend-icon="mdi-cog" title="Настройки" />
      </v-list>
    </v-navigation-drawer>
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'

const drawer = ref(false)
</script>
