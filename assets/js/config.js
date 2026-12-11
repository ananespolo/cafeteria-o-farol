/* Configuração d'O Farol: é aqui que se troca o link do cardápio e os horários. */
window.OFAROL = {
  // Link do cardápio (PDF, página, Linktree...). Enquanto estiver vazio,
  // os botões levam para a página "o cardápio está saindo do forno".
  // O endereço curto /cardapio/ redireciona para cá: bom para QR code nas mesas.
  cardapioUrl: '',

  // Mural do Farol (#OndeALuzAcende): fotos de clientes, sempre com autorização de quem aparece.
  // Para incluir uma foto, coloque a imagem em assets/img/mural/ e acrescente uma linha, por exemplo:
  //   { foto: 'assets/img/mural/ana.jpg', nome: 'Ana', texto: 'O melhor coado da cidade!' },
  // "nome" e "texto" são opcionais. As mais novas ficam em cima da lista.
  mural: [
  ],

  // Link para avaliar no Google (no Perfil da Empresa: "Pedir avaliações").
  // Enquanto estiver vazio, o link "Deixar uma avaliação" não aparece no mural.
  avaliacaoUrl: '',

  fusoHorario: 'America/Sao_Paulo',
  diasAbertos: [1, 2, 3, 4, 5, 6], // 0 = domingo, 1 = segunda ... 6 = sábado
  abre: '08:00',
  fecha: '19:00',
  horaDoFarol: { inicio: '17:00', fim: '19:00' }
};
