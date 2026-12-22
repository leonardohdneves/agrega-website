# agrega-website
Website corporativo da Agrega - ERP para Construção Civil

## Vídeos do YouTube

Os vídeos ficam em `lib/videos.ts`. Para um vídeo aparecer no site, cole o código do YouTube no campo `youtube`
(o que vem depois de `v=` no link). Sem código, o vídeo não aparece.

- O vídeo com `destaque: true` ("Conheça o Agrega") aparece na página inicial, logo abaixo da órbita dos apps.
- Todos os vídeos com código aparecem em `/videos`, agrupados por app. O link "Vídeos" do menu e do rodapé só aparece quando houver pelo menos um.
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
