<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="6" class="text-center">
        <h1 class="text-h3">404</h1>
        <p class="text-body-1 mt-2">Страница не найдена</p>
        <v-btn :to="{ name: 'Home' }" color="primary" class="mt-4">На главную</v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
</script>
