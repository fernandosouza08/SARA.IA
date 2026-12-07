// Sara IA — projeto de estudo de Fernando Souza
var chat = document.getElementById('chat');
var form = document.getElementById('form');
var entrada = document.getElementById('entrada');
var whats = 'https://wa.me/5511925302313?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20de%20site%20com%20a%20Nexus%20Tech.';

function bolha(texto, quem) {
  var div = document.createElement('div');
  div.className = 'msg ' + quem;
  div.innerHTML = texto;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function responder(pergunta) {
  var q = pergunta.toLowerCase();
  if (q.includes('orçamento') || q.includes('orcamento') || q.includes('preço') || q.includes('preco') || q.includes('custa')) {
    return 'Cada projeto é sob medida, então o valor depende do que sua empresa precisa. Me chama no <a href="' + whats + '" target="_blank" rel="noopener">WhatsApp da Nexus Tech</a> que o Fernando monta um orçamento sem compromisso.';
  }
  if (q.includes('parceiro') || q.includes('parceiros') || q.includes('cliente') || q.includes('clientes')) {
    return 'A <strong>Nexus Tech</strong> ainda está buscando seus primeiros clientes e parceiros. O Fernando está construindo a empresa com honestidade, aprendendo e evoluindo a cada projeto — sem inventar clientes que ainda não existem.';
  }
  if (q.includes('nexus') || q.includes('faz') || q.includes('serviço') || q.includes('servico') || q.includes('site')) {
    return 'A <strong>Nexus Tech</strong> cria sites e sistemas sob medida: sites institucionais, landing pages, sistemas web e sites rápidos e responsivos. Veja em <a href="https://nexustech.dev.br/" target="_blank" rel="noopener">nexustech.dev.br</a>.';
  }
  if (q.includes('criou') || q.includes('quem') || q.includes('fernando')) {
    return 'Fui criada pelo <strong>Fernando Souza</strong>, estudante de ADS e de programação front-end na DevClub, em migração da área de segurança para a tecnologia. Sou um projeto de estudo dele, construído com apoio de IA e referências — e estou evoluindo junto com ele.';
  }
  if (q.includes('instagram')) {
    return 'Nosso Instagram é o <a href="https://www.instagram.com/nexustech.dev" target="_blank" rel="noopener">@nexustech.dev</a>. Segue lá!';
  }
  if (q.includes('oi') || q.includes('olá') || q.includes('ola') || q.includes('bom dia')) {
    return 'Olá! Eu sou a Sara, assistente virtual da Nexus Tech. Posso te contar o que a Nexus faz ou te passar o WhatsApp para um orçamento. O que você prefere?';
  }
  return 'Ainda estou aprendendo e não sei responder isso. Mas posso te ajudar com informações sobre a Nexus Tech, ou você pode falar direto com o Fernando no <a href="' + whats + '" target="_blank" rel="noopener">WhatsApp</a>.';
}

function enviar(texto) {
  if (!texto.trim()) return;
  bolha(texto.replace(/</g, '&lt;'), 'voce');
  setTimeout(function () { bolha(responder(texto), 'sara'); }, 450);
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  enviar(entrada.value);
  entrada.value = '';
});
document.querySelectorAll('.sugestoes button').forEach(function (b) {
  b.addEventListener('click', function () { enviar(b.dataset.q); });
});

bolha('Olá! Eu sou a <strong>Sara</strong>, assistente virtual da Nexus Tech — um projeto de estudo do Fernando. Pergunte o que a Nexus faz ou peça um orçamento.', 'sara');
