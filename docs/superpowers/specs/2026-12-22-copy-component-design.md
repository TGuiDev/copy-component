# Copy Component: desenho

Status: aguardando aprovação

## Intenção
App web público e gratuito. A pessoa digita o nome de um componente do shadcnblocks, vê o exemplo funcionando e copia o código completo em TSX, JSX ou HTML. O motivo ("agilizar projetos sem instalar cada componente para testar") é suposição nossa, ainda não confirmada.

## Objetivos
- Buscar nos cerca de 7.000 itens do registry por nome, título e descrição.
- Gratuitos: exemplo ao vivo e código nos três formatos.
- Pro: nome, descrição, link oficial e alternativas gratuitas com código.
- Nenhuma busca por item existente termina sem código útil.

## Fora do escopo
- Login, pagamento, anúncios, favoritos e chave Pro de visitantes.
- Outras bibliotecas além de shadcnblocks e shadcn/ui na primeira versão.

## O que não pode acontecer
- Exibir ou reconstruir código, layout, textos ou imagens de um item Pro.
- Hospedar cópia do código do shadcnblocks ou oferecer instalação fora do registry oficial.
- Apresentar componentes deles como nossos.

## Abordagens
1. **Diretório gratuito com alternativas (escolhida pelo usuário).** Respeita as condições conhecidas; depende da permissão, que é revogável.
2. **Várias bibliotecas desde o início.** Mais código, porém exige conferir cada licença. A estrutura deixa espaço para isso.
3. **Chave Pro de cada visitante.** Descartada: parece violar a regra de não exibir código pago.

A reconstrução dos Pro pelo inspecionar foi pedida e recusada; as alternativas a substituem.

## Experiência
- **Início:** campo de busca com sugestões e categorias.
- **Página `/c/<nome>` de item gratuito:** título, crédito e link; prévia com tema claro/escuro e larguras de celular, tablet e desktop; abas TSX, JSX e HTML com copiar e baixar; dependências e comando oficial (`npx shadcn@latest add https://www.shadcnblocks.com/r/<nome>.json`).
- **Item Pro:** aviso "Pro", descrição, botão "Ver no shadcnblocks" e, abaixo, originais nossos da categoria e gratuitos parecidos.
- **Originais em `/o/<nome>`:** a mesma página, com licença MIT nossa.
- Interface em português, acessível por teclado e utilizável no celular.

## Como funciona
- **Base:** Next.js, TypeScript, Tailwind 4 e shadcn/ui. Sem banco de dados.
- **Índice:** o servidor lê `/r/registry.json`, reduz a nome, título, descrição e categoria, e renova uma vez por dia. Só metadados.
- **Código:** o navegador do visitante busca `/r/<nome>.json` direto no registry (o CORS deles permite). Nada fica salvo no nosso servidor, e o limite observado (300 pedidos por janela) não se concentra nele.
- **Gratuito ou Pro:** o índice não informa. Resposta 200 é gratuito; 401 é Pro. O selo aparece ao abrir o item, não na busca.
- **Gratuitos parecidos:** testa até 8 itens da mesma categoria, 4 por vez, e mostra até 3 que respondam 200. Se nenhum responder, ficam os originais.
- **TSX:** arquivos originais mais os componentes base do shadcn/ui que eles importam, resolvidos recursivamente.
- **JSX:** remove os tipos, preserva o JSX e formata.
- **Prévia:** compila no navegador e roda em iframe isolado (`sandbox="allow-scripts"`, sem acesso à nossa página).
- **HTML:** captura o resultado renderizado e o CSS usado em um arquivo que abre sozinho. Imagens seguem com o endereço original. Interações que dependem de React não funcionam, e a aba avisa isso.

## Originais
20 componentes, dois por categoria: hero, features, pricing, FAQ, depoimentos, rodapé, menu, contato, login e dashboard. Criados do zero com shadcn/ui, textos e imagens próprios, sem usar um item Pro como referência. Categorias sem original mostram o mais próximo por uma tabela de equivalência; sem equivalente, a seleção geral.

## Erros
- Nome inexistente: sugere os mais próximos.
- Registry fora do ar ou limite atingido (429): explica e oferece tentar de novo; originais continuam funcionando.
- Prévia falha (ex.: dependência sem suporte): TSX e JSX continuam disponíveis; HTML fica indisponível com explicação.

## Testes
- Unitários: busca, categoria, TSX para JSX, resolução de dependências, tratamento de 200/401/404/429.
- No navegador: fluxo gratuito, fluxo Pro, cópia dos três formatos, HTML baixado abrindo sozinho.
- Verificação de que uma resposta 401 nunca gera exibição de código.
- Os 20 originais renderizam nos dois temas e três larguras.

## Antes de publicar
- Ler o texto completo dos termos: só vimos um resumo de busca.
- Pedir confirmação ao shadcnblocks, sobretudo para as versões JSX e HTML. Uma chave de configuração desliga essas abas para itens deles se a resposta for não.
- Escolher onde hospedar.
