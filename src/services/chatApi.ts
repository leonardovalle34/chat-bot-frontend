import type { IApiResponse } from '@/types/IChats';

export class ChatService {
  private apiUrl: string = import.meta.env.VITE_API_URL;

  async sendMessage(userMessage: string): Promise<IApiResponse> {
    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMessage
        })
      });

      if (!response.ok) {
        throw new Error(`Erro: ${response.status} - ${response.statusText}`);
      }

      const data = await response.json();

      return {
        response: data.response || data.message || data.answer || 'Resposta recebida',
        status: 'success',
        model: data.model || 'sua-api'
      };
    } catch (error) {
      console.error('Erro na API:', error);
      return {
        response: 'Desculpe, ocorreu um erro na comunicação. Tente novamente.',
        status: 'error',
        model: ''
      };
    }
  }
}
