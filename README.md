# O Farol · Cafeteria & Confeitaria

Landing page d'O Farol, cafeteria e confeitaria no centro de Guaratuba (PR).

**Preview:** https://ananespolo.github.io/o-farol/

## Como atualizar

O que muda com frequência fica em `assets/js/config.js`:

- `cardapioUrl`: link do cardápio. Enquanto estiver vazio, os botões "Ver cardápio" levam a uma página de aviso ("O cardápio está saindo do forno").
- `diasAbertos`, `abre`, `fecha`: dias e horário de funcionamento (0 = domingo). Eles controlam o aviso "Aberto agora / Fechado agora", a luminária da fachada e o destaque do dia na tabela de horários.
- `horaDoFarol`: início e fim do ritual da tarde, usados na contagem regressiva.

Os horários também estão escritos no `index.html` (tabela de horários, rodapé e dados para o Google). Se mudarem, atualize os dois arquivos.

## Link fixo do cardápio

`https://ananespolo.github.io/o-farol/cardapio/` redireciona para o `cardapioUrl`. Use esse endereço no QR code das mesas: se o cardápio mudar de lugar, basta trocar o link no `config.js` e o QR continua valendo.

## Logo, ícones e selos

Os SVGs em `assets/img/` foram exportados do arquivo "O Farol — Identidade Visual" no Figma:

- `logo/`: componentes "Logo final · Assinatura" e "Logo final · Símbolo"
- `icones/`: os 8 ícones da etapa "9.2 Ícones"
- `selos/`: componentes "Selo / … · Ícone"

Na exportação, só os fundos dos quadros do Figma foram retirados e o enquadramento foi ajustado ao desenho. Os traços são os originais. O favicon e a imagem de compartilhamento (`assets/img/og-image.png`) foram gerados a partir desses SVGs.

## Pendências

- Os itens da vitrine são exemplos tirados do manual; ajustar com o cardápio real.
- Adicionar Instagram e WhatsApp quando existirem.

## Estrutura

- `index.html`: página principal
- `cardapio/index.html`: redirecionamento para o cardápio
- `404.html`: página de erro
- `assets/css/style.css`: estilos e paleta da marca
- `assets/js/main.js`: interações (status ao vivo, contagem da Hora do Farol, filtros da vitrine, cor do fundo ao rolar)
- `assets/img/`: logo, ícones, selos e imagem de compartilhamento

Site estático, sem etapa de build: o que for enviado para a branch `main` vai ao ar pelo GitHub Pages em cerca de um minuto.
