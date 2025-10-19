<script lang="ts">
  export default {
    name: 'ChatBot'
  };
</script>
<script setup lang="ts">
  import type { IChatMessage } from '@/types/IChats';
  import { ref, computed, onMounted, nextTick } from 'vue';
  import '../../style/ChatBot.css';
  import { ChatService } from '@/services/chatApi';

  const userInput = ref<string>('');
  const messages = ref<IChatMessage[]>([]);
  const loading = ref<boolean>(false);
  const messagesContainer = ref<HTMLElement | null>(null);

  onMounted(() => {
    addMessage({
      id: '1',
      text: 'Olá! Como posso ajudar você hoje?',
      type: 'bot',
      timestamp: new Date()
    });
  });

  const statusClass = computed(() => ({
    online: messages.value.length > 0,
    offline: messages.value.length === 0
  }));

  const statusText = computed(() =>
    messages.value.length > 0 ? 'Online' : 'Pronto para conversar'
  );

  const addMessage = (message: IChatMessage) => {
    const newMessage: IChatMessage = {
      ...message,
      id: Date.now().toString()
    };
    messages.value.push(newMessage);
    scrollToBottom();
  };

  const formatTime = (timestamp: Date): string => {
    return timestamp.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const scrollToBottom = () => {
    nextTick(() => {
      if (messagesContainer.value) {
        messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
      }
    });
  };

  const sendMessage = async (): Promise<void> => {
    if (!userInput.value.trim() || loading.value) return;

    const userMessage = userInput.value.trim();
    userInput.value = '';

    addMessage({
      text: userMessage,
      type: 'user',
      timestamp: new Date()
    });

    loading.value = true;
    try {
      const chatService = new ChatService();
      const apiResponse = await chatService.sendMessage(userMessage);
      if (apiResponse.status === 'success') {
        addMessage({
          id: (Date.now() + 1).toString(),
          text: apiResponse.response,
          type: 'bot',
          timestamp: new Date()
        });
      } else {
        throw new Error(apiResponse.response);
      }
    } catch (error) {
      addMessage({
        id: (Date.now() + 1).toString(),
        text: 'Erro ao conectar com a API. Tente novamente.',
        type: 'bot',
        timestamp: new Date()
      });
    } finally {
      loading.value = false;
    }
  };
</script>
<template>
  <div class="chat-container">
    <div class="chat-header">
      <h2>🤖 ChatBot IA</h2>
      <div class="status" :class="statusClass">
        {{ statusText }}
      </div>
    </div>
    <div class="chat-messages" ref="messagesContainer">
      <div v-for="message in messages" :key="message.id" :class="['message', message.type]">
        <div class="message-avatar">
          {{ message.type === 'user' ? '👤' : '🤖' }}
        </div>
        <div class="message-content">
          <div class="message-text">{{ message.text }}</div>
          <div class="message-time">
            {{ formatTime(message.timestamp) }}
          </div>
        </div>
      </div>
      <div v-if="loading" class="message bot">
        <div class="message-avatar">🤖</div>
        <div class="message-content">
          <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </div>
    <div class="chat-input">
      <input
        v-model="userInput"
        @keyup.enter="sendMessage"
        placeholder="Digite sua mensagem..."
        :disabled="loading"
        type="text"
      />
      <button @click="sendMessage" :disabled="loading || !userInput.trim()" class="send-button">
        {{ loading ? '⏳' : '📤' }}
      </button>
    </div>
  </div>
</template>
