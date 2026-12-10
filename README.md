# Natleaf TEA

Site de acolhimento sobre autismo para pessoas autistas, famílias e cuidadores. Endereço planejado: `tea.natleaf.com.br`.

Site estático (HTML, CSS e um pouco de JavaScript), sem build e sem rastreamento.

## Páginas

- `index.html`: home (quem somos, dúvidas, estudos e notícias, chamada das brincadeiras, comunidade, rodapé).
- `brincadeiras.html`: área das crianças, sem marca e sem rastreamento: Minha rotina (manhã, noite, dentista, cabelo, médico, festa e uma montada pela família, com impressão), Primeiro e depois, Esperar, Respirar com a folha e Como estou?. Para sair, é preciso segurar o botão "Área dos adultos" por 3 segundos.
- `conversar.html`: prancha de conversa para quem se comunica sem falar. Botões que falam com a voz do próprio aparelho, frase montada, grupos (essenciais, sentimentos, necessidades, pessoas). Nada é gravado.

## Estrutura

```
assets/css/site.css           estilos da home
assets/css/brincadeiras.css   estilos da área das crianças
assets/js/site.js             modo calmo, tamanho do texto, busca nas dúvidas, filtro do blog, saída da área infantil
assets/js/pictos.js           pictogramas próprios (desenhados do zero) e a voz do aparelho
assets/js/brincadeiras.js     as brincadeiras
assets/css/conversar.css      estilos da prancha de conversa
assets/img/                   fotos, logo e símbolo da Natleaf, ícones
```

## Ver no computador

Abra `index.html` no navegador, ou rode `npx serve .` na pasta.

## O que já funciona

- Modo calmo e tamanho do texto (ficam salvos no navegador da pessoa).
- Prancha de conversa e as cinco brincadeiras.
- Busca nas dúvidas e filtro por tipo de texto.
- Botão de Libras (VLibras, do governo federal).

O resto (enviar dúvida, comunidade, caminhos, posts, cartilha) ainda é só layout.

## Antes de ir ao ar

- [ ] Preencher `[NOME DO REVISOR]` e `[DATA]` nas dúvidas, com um profissional de saúde revisando as respostas.
- [ ] Escolher o caso público do blog (`[TÍTULO DO CASO PÚBLICO]`).
- [ ] Trocar as fotos geradas por IA por fotos reais, autorizadas pelas famílias ou de banco licenciado.
- [ ] Revisão jurídica do conteúdo sobre canabidiol (regras da Anvisa sobre divulgação) e da área infantil (ECA Digital).
- [ ] Retirar `<meta name="robots" content="noindex, nofollow">` das duas páginas.
- [ ] Publicar no Cloudflare e apontar `tea.natleaf.com.br`.
