/* O Farol · endereço curto /cardapio/
   Leva para o cardápio definido em assets/js/config.js. Como no main.js, só segue links https
   (ou do próprio site): um endereço errado no config.js nunca vira redirecionamento,
   e a página de aviso continua no lugar. */
(() => {
  'use strict';

  const valor = (window.OFAROL || {}).cardapioUrl;
  if (!valor) return;

  let destino = '';
  try {
    // Endereços relativos contam a partir da página inicial, como nos botões do site
    const url = new URL(String(valor).trim(), new URL('../', location.href));
    const mesmoSite = url.origin === location.origin && url.protocol === location.protocol && /^(https?|file):$/.test(url.protocol);
    if (url.protocol === 'https:' || mesmoSite) destino = url.href;
  } catch (e) { /* endereço inválido */ }

  if (!destino) {
    console.warn(`config.js: cardapioUrl ignorado ("${valor}"). Use um endereço que comece com https://`);
    return;
  }
  // Apontar para esta mesma página faria a página recarregar sem parar
  if (destino.split('#')[0] === location.href.split('#')[0]) return;

  location.replace(destino);

  // Se o cardápio demorar a abrir, a página mostra o link
  document.addEventListener('DOMContentLoaded', () => {
    const titulo = document.querySelector('[data-capa-titulo]');
    const texto = document.querySelector('[data-capa-texto]');
    if (titulo) titulo.textContent = 'Abrindo o cardápio…';
    if (texto) {
      const a = document.createElement('a');
      a.href = destino;
      a.textContent = 'toque aqui';
      texto.textContent = 'Se não abrir sozinho, ';
      texto.append(a, '.');
    }
  });
})();
