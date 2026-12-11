/* Configuração d'O Farol: é aqui que se troca o link do cardápio e os horários. */
window.OFAROL = {
  // Link do cardápio (PDF, página, Linktree...). Enquanto estiver vazio,
  // os botões levam para a página "o cardápio está saindo do forno".
  // O endereço curto /cardapio/ redireciona para cá: bom para QR code nas mesas.
  cardapioUrl: '',

  fusoHorario: 'America/Sao_Paulo',
  diasAbertos: [1, 2, 3, 4, 5, 6], // 0 = domingo, 1 = segunda ... 6 = sábado
  abre: '08:00',
  fecha: '19:00',
  horaDoFarol: { inicio: '17:00', fim: '19:00' }
};
