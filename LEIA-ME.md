# Sarah IA — Nexus Tech (Web App + APK)

## O que tem aqui
- `index.html` — a Sarah completa (chat, voz, imagem, holograma)
- `manifest.json` + `sw.js` — fazem esse site funcionar como **app instalável** (PWA)
- ícones prontos nos tamanhos que Android/iPhone pedem

## 1) Versão Web (hospedar)
Suba essa pasta inteira em qualquer serviço de hospedagem gratuito, por exemplo:
- **Netlify** (netlify.com) → arrasta a pasta e pronto
- **Vercel** (vercel.com)
- **GitHub Pages**

Depois de publicado, qualquer pessoa que abrir o link no celular vai poder tocar em
"Adicionar à tela inicial" e o site vira um app com ícone, abre em tela cheia, sem
barra do navegador — já funciona como um app de verdade.

## 2) Gerar o APK (app real pro Android)
Importante ser honesto: eu não consigo compilar um `.apk` diretamente aqui no chat —
isso exige o Android SDK e o Gradle, ferramentas que não tenho acesso aqui.

Mas depois que você hospedar o site (passo 1), gerar o APK é rápido e gratuito, sem
precisar instalar Android Studio:

1. Acesse **pwabuilder.com**
2. Cole a URL do seu site publicado
3. Clique em "Package for Stores" → escolha **Android**
4. Ele gera um `.apk` (pra testar/instalar direto) e um `.aab` (pra publicar na Play Store)
5. Baixa o `.apk`, manda pro celular e instala

Esse é o mesmo processo que empresas grandes usam pra transformar PWA em app Android
(usa a tecnologia Trusted Web Activity do Google).

## Observação sobre a API
O chat chama a API da Anthropic direto do navegador. Pra uso real (fora de teste),
o ideal é colocar essa chamada atrás de um servidor seu, pra não expor a chave de API
no código do site. Posso te ajudar a montar esse servidor também, se quiser.
