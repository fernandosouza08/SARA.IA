# Sarah IA — Nexus Tech (Web App + APK)

## O que tem aqui
- `index.html` — a Sarah completa (chat, voz, imagem, holograma)
- `manifest.json` + `sw.js` — fazem esse site funcionar como **app instalável** (PWA)
- `netlify/functions/chat.js` — servidor que guarda sua chave de API em segredo e fala com o Gemini
- ícones prontos nos tamanhos que Android/iPhone pedem

## 1) Pegar sua chave de API (obrigatório — Google AI Studio, gratuito)
1. Acesse **aistudio.google.com**
2. Faça login com sua conta Google
3. Vá em "Get API key" e crie uma chave nova
4. Guarde essa chave — você vai colar no Netlify no próximo passo, NUNCA direto no código

## 2) Publicar o site (Netlify)
1. Crie uma conta grátis em **netlify.com**
2. Arraste essa pasta inteira pra área de deploy do Netlify
3. Depois do deploy, vá em **Site settings → Environment variables**
4. Adicione uma variável:
   - Nome: `GEMINI_API_KEY`
   - Valor: a chave que você pegou no passo 1
5. Vá em **Deploys** e clique em "Trigger deploy" pra aplicar a variável
6. Pronto — o site publicado já vai conseguir conversar de verdade

⚠️ Sem esse passo, o chat mostra erro de conexão — é o servidor que não tem
a chave configurada ainda.

## 3) Instalar como app (Android/iPhone)
Depois de publicado, abra o link do site no celular e toque em "Adicionar à tela
inicial". Vira um app com ícone, tela cheia, sem barra do navegador.

## 4) Gerar o APK (app real pro Android)
Importante ser honesto: eu não consigo compilar um `.apk` diretamente aqui no chat —
isso exige o Android SDK e o Gradle, ferramentas que não tenho acesso aqui.

Mas depois que o site estiver publicado (passo 2), gerar o APK é rápido e gratuito,
sem precisar instalar Android Studio:

1. Acesse **pwabuilder.com**
2. Cole a URL do seu site publicado
3. Clique em "Package for Stores" → escolha **Android**
4. Ele gera um `.apk` (pra testar/instalar direto) e um `.aab` (pra publicar na Play Store)
5. Baixa o `.apk`, manda pro celular e instala

Esse é o mesmo processo que empresas grandes usam pra transformar PWA em app Android
(usa a tecnologia Trusted Web Activity do Google).

## Observação
O Gemini tem uma camada gratuita com limite de uso por dia. Se a Sarah começar a
parar de responder depois de muitas mensagens, provavelmente é esse limite — dá
pra acompanhar em aistudio.google.com.
