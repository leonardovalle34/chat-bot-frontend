<script setup lang="ts">
  import ChatBot from './components/ChatBot/ChatBot.vue';
  import FooterComponent from './components/Footer/FooterComponent.vue';
</script>

<template>
  <ChatBot />
  <FooterComponent />
</template>

<style scoped>
  .app {
    height: 100% !important;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
</style>
