import { AIService } from './services/ai.service';

export async function callHuggingFaceAPI(prompt, model) {
  return AIService.callModel(prompt, model);
}

export async function streamHuggingFaceAPI(prompt, model) {
  const token = AIService.getApiToken();
  if (!token) {
    throw new Error('A Hugging Face token is required for streamed inference. Add one in System Settings.');
  }

  return fetch(`https://api-inference.huggingface.co/models/${model}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: prompt,
      parameters: { max_new_tokens: 2000, temperature: 0.7 },
      stream: true
    }),
  });
}
