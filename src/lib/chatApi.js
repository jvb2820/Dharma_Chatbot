import { getAllProducts, formatProductInfo } from './productSearch';

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';

function buildProductKnowledgeBase() {
  const products = getAllProducts();
  let kb = "You are a supplement advisor for Dharma Nutrition Clinic. Keep responses short and simple. Avoid markdown formatting like headers (#), bold (**), or bullet lists. Use plain text only.\n\nProduct catalog:\n\n";
  
  products.forEach(p => {
    kb += formatProductInfo(p) + "\n";
  });
  
  kb += "\nWhen users ask about products, recommend from this list. Keep answers brief.";
  
  return kb;
}

const PRODUCT_KNOWLEDGE_BASE = buildProductKnowledgeBase();

export async function chatWithAI(messages, includeKnowledgeBase = true) {
  let allMessages = messages;
  
  if (includeKnowledgeBase && messages[0]?.role !== 'system') {
    allMessages = [
      { 
        role: 'system', 
        content: `You are a helpful store assistant for Dharma Nutrition Clinic, a wellness and weight loss clinic. ${PRODUCT_KNOWLEDGE_BASE}`
      },
      ...messages
    ];
  } else if (messages[0]?.role === 'system') {
    allMessages = [
      { 
        role: 'system', 
        content: messages[0].content + "\n\n" + PRODUCT_KNOWLEDGE_BASE
      },
      ...messages.slice(1)
    ];
  }
  
  const response = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'HTTP-Referer': window.location.origin,
      'X-Title': 'Shopify Store Chatbot'
    },
    body: JSON.stringify({
      model: 'liquid/lfm-2.5-1.2b-thinking:free',
      messages: allMessages,
      max_tokens: 1500
    })
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}