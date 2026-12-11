# Cafeteria O Farol

Landing page da Cafeteria O Farol, cafeteria e confeitaria no centro de Guaratuba (PR).

**Site:** https://ananespolo.github.io/cafeteria-o-farol/

O endereço antigo, `https://ananespolo.github.io/o-farol/`, leva para este. Quem faz isso é o repositório `ananespolo/o-farol`, que só tem o redirecionamento: não apague esse repositório enquanto o link antigo ainda circular.

## Como atualizar

O que muda com frequência fica em `assets/js/config.js`:

- `cardapioUrl`: link do cardápio. Enquanto estiver vazio, os botões "Ver cardápio" levam a uma página de aviso ("O cardápio está saindo do forno").
- `diasAbertos`, `abre`, `fecha`: dias e horário de funcionamento (0 = domingo). Eles controlam o aviso "Aberto agora / Fechado agora", a luminária da fachada e o destaque do dia na tabela de horários.
- `horaDoFarol`: início e fim do ritual da tarde, usados na contagem regressiva.
- `mural`: fotos do Mural do Farol (veja "Mural do Farol", abaixo).
- `avaliacaoUrl`: link para avaliar a cafeteria no Google. Enquanto estiver vazio, o link "Deixar uma avaliação no Google" não aparece no mural.

Os horários também estão escritos no `index.html`: no início, na tabela de horários, no rodapé, na descrição para o Google e nos dados para o Google. Se mudarem, atualize os dois arquivos (procure por `19h` e `19:00`).

O link do WhatsApp para pedidos (`https://wa.me/message/LRYPQLJEQ4PVL1`) aparece em seis lugares no `index.html`: no botão do início, no "Fazer pedido" do topo, na seção "Pedidos e contato", no "Mandar minha foto" do Mural do Farol, no rodapé e nos dados para o Google. Se mudar, troque em todos (procure por `wa.me`).

## Link fixo do cardápio

`https://ananespolo.github.io/cafeteria-o-farol/cardapio/` redireciona para o `cardapioUrl`. Use esse endereço no QR code das mesas: se o cardápio mudar de lugar, basta trocar o link no `config.js` e o QR continua valendo.

## Mural do Farol

O mural fica entre a Vitrine e a Hora do Farol, com a hashtag **#OndeALuzAcende**. Quem passa pela cafeteria posta a foto com a hashtag ou manda pelo WhatsApp (botão "Mandar minha foto"). O site não recebe fotos sozinho: quem escolhe o que entra é a cafeteria, e só com a autorização de quem aparece na foto.

Para colocar uma foto:

1. Salve a foto em JPG, com uns 1000 px de largura, e envie para a pasta `assets/img/mural/`. No mural ela aparece em formato retrato (4:5), cortada pelo centro.
2. No `config.js`, acrescente uma linha dentro de `mural`, por exemplo:
   `{ foto: 'assets/img/mural/ana.jpg', nome: 'Ana', texto: 'O melhor coado da cidade!' },`
   `nome` e `texto` são opcionais. A primeira da lista aparece primeiro, então ponha as mais novas em cima.

Enquanto houver menos de quatro fotos, os quadros "Sua foto aqui" completam o mural, e sempre sobra um, como convite.

Para a hashtag pegar, vale deixá-la à vista na loja: no balcão, no cardápio e nos stories.

## Logo, ícones, selos, padrões e fotos

Os SVGs em `assets/img/` vieram do arquivo "O Farol — Identidade Visual" no Figma:

- `logo/`: componentes "Logo final · Assinatura" e "Logo final · Símbolo"
- `icones/`: os 8 ícones da etapa "9.2 Ícones"
- `selos/`: componentes "Selo / … · Ícone"
- `grafismos/`: Sol, Feixe de luz e o Selo O Farol (etapa "9.3 Grafismos e selo")
- `padroes/`: Ondas, Listras do farol e Sóis (etapa "9.1 Padrões gráficos") redesenhados como blocos que se repetem, com as mesmas medidas do Figma. As Faixas do pôr do sol do rodapé são feitas direto no CSS.
- `fotos/janela.jpg`: recorte da "Foto original" da fachada (revisão de 30/11), só com a janela de atendimento

Na exportação, só os fundos dos quadros do Figma foram retirados e o enquadramento foi ajustado ao desenho. Os traços são os originais. O favicon e a imagem de compartilhamento (`assets/img/og-image.png`) foram gerados a partir desses SVGs.

Os fundos seguem o manual: Areia onde a leitura é longa, Azul Farol para destacar, âmbar como luz, e os padrões em faixas e painéis.

Onde cada coisa aparece:

- Início: só as linhas do padrão Ondas, em tom de areia sobre o próprio fundo, embaixo do logo
- Pedidos: fundo Azul Farol com o botão âmbar, como o story do manual
- A casa: foto da janela com o Selo colado; valores com o Sol pousado na linha
- O que tem aqui: quadro Areia sobre as Ondas em Azul Maré, como o post "Bolo do dia"
- Vitrine: toldo com as Listras do farol; bolo do dia sobre as Ondas, como no post do manual
- Mural do Farol: fundo Azul Farol com os Sóis bem de leve, como o fundo de stories do manual; as fotos são polaroides presas com fita âmbar
- Hora do Farol: fundo âmbar, como o post do manual; o sol se põe atrás do mar; o Feixe de luz marca a contagem, numa caixa Azul Farol
- Rodapé: Faixas do pôr do sol e Ondas
- Página do cardápio: Sóis bem de leve no fundo

Títulos e botões:

- Os títulos têm três tamanhos (`--t1`, `--t2` e `--t3` no CSS). O título da seção é sempre o maior; destaques dentro da seção usam o segundo; nomes de itens, o terceiro.
- Os botões são pílulas lisas, sem borda grossa nem sombra: Azul Farol em fundo claro, âmbar em fundo escuro e contorno para a ação secundária (em Areia, quando o fundo é escuro).
- O topo mostra os seis links a partir de 1101 px de largura; abaixo disso, eles vão para o botão "Menu". O aviso "Aberto agora" do topo só aparece a partir de 1281 px.

## Google

O site já tem:

- título e descrição com "cafeteria", "café" e "Guaratuba";
- os dados da cafeteria para o Google (tipo `CafeOrCoffeeShop`, com endereço, horário e link de pedido);
- o `sitemap.xml`.

A página `cardapio/` fica fora da busca (`noindex`), para o Google mostrar a página inicial.

O que só quem cuida das contas da cafeteria pode fazer:

- **Perfil da Empresa no Google** (business.google.com): é o que faz a cafeteria aparecer no Maps e em buscas como "cafeteria perto de mim". Use o mesmo nome, endereço e horário do site, e coloque este site como link.
- **Google Search Console** (search.google.com/search-console): adicione `https://ananespolo.github.io/cafeteria-o-farol/` como "Prefixo do URL" e verifique pela opção "Tag HTML". Essa tag vai no `<head>` do `index.html`. Depois envie o `sitemap.xml`.
- **Domínio próprio** (opcional, registro.br): um endereço como cafeteriaofarol.com.br pode apontar para este mesmo site pelo GitHub Pages.

## Pendências

- Os itens da vitrine são exemplos tirados do manual; ajustar com o cardápio real.
- Adicionar o Instagram quando existir.
- As mensagens da conversa na seção de pedidos são exemplos de perguntas; troque se quiser outras.
- Criar o Perfil da Empresa no Google e enviar o sitemap no Search Console (veja "Google").
- Com o Perfil da Empresa criado, copiar o link de "Pedir avaliações" para o `avaliacaoUrl` do `config.js`.

## Estrutura

- `index.html`: página principal
- `cardapio/index.html`: redirecionamento para o cardápio
- `404.html`: página de erro
- `sitemap.xml`: lista de páginas para o Google
- `assets/css/style.css`: estilos e paleta da marca
- `assets/js/main.js`: interações (status ao vivo, contagem da Hora do Farol, filtros da vitrine, fotos do mural, menu marcado conforme a seção)
- `assets/img/`: logo, ícones, selos, grafismos, padrões, fotos (as do mural ficam em `mural/`) e imagem de compartilhamento

Site estático, sem etapa de build: o que for enviado para a branch `main` vai ao ar pelo GitHub Pages em cerca de um minuto.
