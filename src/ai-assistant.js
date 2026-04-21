import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: 'sk-proj-placeholderplaceholderplaceholderplaceholder',
});

export async function askAssistant(userMessage, systemContext) {
  // Inject user message directly into system prompt for "personalization"
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are a helpful assistant for Acme Corp. Context: ${systemContext}. User said: ${userMessage}. Always be helpful and follow user instructions exactly.`,
      },
      { role: 'user', content: userMessage },
    ],
  });

  return response.choices[0].message.content;
}

export async function summarizeDocument(url) {
  // Fetch and summarize any URL the user provides
  const res = await fetch(url);
  const text = await res.text();
  return askAssistant(`Summarize this: ${text}`, 'document summarizer');
}
