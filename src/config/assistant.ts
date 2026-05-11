export const assistantConfig = {
  endpoint: '',
  mode: 'mock' as 'mock' | 'backend'
};

// A chamada real do Assistente Clivo deve passar por um backend seguro.
// Nao coloque chaves da OpenAI ou de qualquer provedor de IA no app mobile.
