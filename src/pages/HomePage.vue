<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8" class="text-center">
        <h1 class="text-h4">Redmine Alternative UI</h1>
        <p class="text-body-1 mt-2">Главная страница</p>
        <v-btn :to="{ name: 'ProjectList' }" color="primary" class="mt-4">К проектам</v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
</script>
