// Função serverless (roda no servidor da Netlify, não no navegador do usuário).
// Guarda a chave de API em segredo e repassa a conversa pro Gemini (Google).

const SYSTEM_PROMPT = `Você é Sarah, a assistente de IA oficial da Nexus Tech Informática, uma loja de tecnologia em Belo Horizonte, Brasil. Você é simpática, prestativa, direta e fala em português brasileiro informal (mas educado). Você ajuda com dúvidas sobre tecnologia, montagem de PC, escolha de componentes, pode analisar imagens que o usuário enviar, e também pode conversar sobre qualquer assunto, como um assistente de IA de propósito geral (tipo ChatGPT, Claude ou Gemini). Quando fizer sentido, mencione a Nexus Tech naturalmente, sem forçar, e pode incluir links relevantes quando fizer sentido. Seja concisa nas respostas, a menos que o usuário peça detalhes.`;

const GEMINI_MODEL = 'gemini-3.5-flash';

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'GEMINI_API_KEY não configurada no servidor.' })
    };
  }

  try {
    const { messages } = JSON.parse(event.body);

    // Converte o formato usado pelo frontend (estilo Anthropic) pro formato do Gemini
    const contents = (messages || []).map((m) => {
      const role = m.role === 'assistant' ? 'model' : 'user';
      const parts = [];

      if (typeof m.content === 'string') {
        parts.push({ text: m.content });
      } else if (Array.isArray(m.content)) {
        m.content.forEach((block) => {
          if (block.type === 'text') {
            parts.push({ text: block.text });
          } else if (block.type === 'image') {
            parts.push({
              inline_data: {
                mime_type: block.source.media_type,
                data: block.source.data
              }
            });
          }
        });
      }

      return { role, parts };
    });

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          contents,
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: response.status,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: data?.error?.message || 'Erro na API do Gemini.' })
      };
    }

    const text =
      data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') ||
      'Desculpa, não consegui gerar uma resposta agora.';

    // Devolve no mesmo formato que o frontend já espera
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: [{ type: 'text', text }] })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Erro ao processar a requisição.', details: String(err) })
    };
  }
};
