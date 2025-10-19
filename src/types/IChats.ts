export interface IChatMessage {
  id?: string;
  text: string;
  type: 'user' | 'bot';
  timestamp: Date;
}

export interface IApiResponse {
  response: string;
  status: 'success' | 'error';
  model?: string;
}

export interface ChatState {
  messages: IChatMessage[];
  loading: boolean;
  error: string | null;
}
