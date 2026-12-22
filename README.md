# agrega-website
Website corporativo da Agrega - ERP para Construção Civil

## Vídeos do YouTube

Os vídeos ficam em `lib/videos.ts`. Para um vídeo aparecer no site, cole o código do YouTube no campo `youtube`
(o que vem depois de `v=` no link). Sem código, o vídeo não aparece.

- O vídeo com `destaque: true` ("Conheça o Agrega") aparece na página inicial, logo abaixo da órbita dos apps.
- Todos os vídeos com código aparecem em `/videos`, agrupados por app. O link "Vídeos" do menu e do rodapé só aparece quando houver pelo menos um.
- As capas ficam em `public/videos/` (as mesmas miniaturas do canal). O player do YouTube só carrega quando a pessoa clica.
