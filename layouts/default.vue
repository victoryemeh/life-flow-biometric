<template>
  <div class="min-h-screen bg-background flex flex-col">
    <main class="flex-1">
      <NuxtPage />
    </main>
  </div>
</template>

<script setup lang="ts">
  import { onMounted } from 'vue'
  import { useAuth } from '~/composables/useAuth'
const { initAuth } = useAuth()

onMounted(() => {
  initAuth()
})
</script>