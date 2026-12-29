# agrega-website
Website corporativo da Agrega - ERP para Construção Civil

## Vídeos do YouTube

Os vídeos ficam em `lib/videos.ts`. Para um vídeo aparecer no site, cole o código do YouTube no campo `youtube`
(o que vem depois de `v=` no link). Sem código, o vídeo não aparece.

- O vídeo com `destaque: true` ("Conheça o Agrega") aparece na página inicial, logo abaixo da faixa do Conecta.
- A página `/videos` mostra só os vídeos com `apresentacao: true`, um por app. Os de operação ficam na lista e no YouTube, sem aparecer na página. O link "Vídeos" do menu e do rodapé só aparece quando houver pelo menos um.
- As capas ficam em `public/videos/` (as mesmas miniaturas do canal). O player do YouTube só carrega quando a pessoa clica.

## Apresentações (área com senha)

Em `/apresentacoes` ficam as apresentações do Agrega para abrir no computador ou no celular. A área fica fora do menu,
do sitemap e do Google, e só abre com senha.

- **Senha:** defina a variável `APRESENTACOES_SENHA` no serviço do site no Railway (aba Variables). Sem ela, a área fica fechada.
  Trocar a senha desconecta quem já tinha entrado. Depois de entrar, o navegador lembra o acesso por 30 dias.
- **Conteúdo:** os slides ficam em `lib/apresentacoes.ts`. Este repositório é público no GitHub, então o texto dos slides
  fica visível lá: use só conteúdo que já pode ser mostrado a clientes.
- **Apresentar:** setas do teclado, barra de espaço, toque na direita ou na esquerda da tela, ou deslizar o dedo. `F` liga a tela cheia
  no computador. O número do slide fica no endereço (`#3`).
- **Uma por sistema:** além da visão geral, há uma apresentação para cada produto (ERP, Incorporadoras, CRM, Concreteiras e Hub)
  e uma do Agrega Conecta, que não é produto: o nome, o ícone e a cor dele vêm de `lib/marcasApresentacoes.ts`.
  Os pacotes vêm de `lib/pacotes.ts`, sem preços.
- **Visual:** com `visual: "novo"`, a apresentação usa o visual novo do site, azul-noite e dourado
  (`components/apresentacoes`). Hoje são a visão geral e a do Conecta. As outras seguem no visual antigo.
- **Vídeo ao lado:** cada apresentação lista em `videos` os ids de `lib/videos.ts` que podem acompanhá-la, em ordem de
  preferência. Aparece o primeiro que já tiver código do YouTube; sem nenhum, a página mostra o espaço "Vídeo em breve".
  Na apresentação, o botão Vídeo abre o vídeo por cima dos slides.
- **Obras públicas:** `/apresentacoes/agrega-obras-publicas` usa dados fictícios, os mesmos do vídeo de demonstração. Sem preços e
  sem nomes de órgãos ou de pessoas. As telas que ainda não existem no ERP levam a palavra Prévia.
- **Duas frentes:** o slide do tipo `colunas` mostra dois cartões; `erp` põe um botão que abre a tela do Agrega ERP em outra aba.
- **Mapa do Tocantins:** o slide do tipo `mapa` mostra as obras fictícias de `lib/obrasExemplo.ts`: cidade, lista de obras e obra. O
  contorno do Estado e a posição das cidades são reais e ficam no próprio arquivo. No mapa, tocar na tela não muda de slide: use os
  botões de baixo ou as setas do teclado.
- **Telas clicáveis:** o slide do tipo `telaPiloto` mostra uma tela inteira com áreas de clique, de `lib/telasObrasPublicas.ts`. As telas em
  `detalhes` só abrem por clique e não entram nas setas nem na contagem.
- **Vídeo e telas atrás da senha:** quando a apresentação tem `videoDoSite`, o vídeo sai do próprio site e não do YouTube. Os arquivos
  ficam em `privado/apresentacoes`, estão listados em `lib/arquivosApresentacoes.ts` e só abrem para quem entrou com a senha. No site,
  a senha protege; no GitHub, enquanto o repositório for público, os arquivos podem ser vistos como o texto dos slides.
