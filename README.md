# Copy Component

Digite o nome de um componente do [Shadcnblocks](https://www.shadcnblocks.com), veja o exemplo e copie o código em TSX, JSX ou HTML. Itens Pro mostram só a descrição, o link oficial e alternativas gratuitas.

## Rodar

Precisa de Node 22 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000. O `npm run build` precisa de acesso a `www.shadcnblocks.com` para montar o índice. Atrás de um proxy, use `NODE_USE_ENV_PROXY=1`.

## Testes

```bash
npm test
```

```bash
NEXT_PUBLIC_BASE_PATH=/copy-component npm run build && NEXT_PUBLIC_BASE_PATH=/copy-component npm run e2e
```

## Como funciona

- `app/catalog.json`: nomes e descrições do registry, gerados no build. Nenhum código deles é hospedado.
- `lib/registry`: o navegador busca o código direto no registry e resolve as dependências. Resposta 401 significa Pro, e nada além do status é lido.
- `preview/`: runtime que executa o componente em um iframe isolado. Para aceitar outro pacote npm, instale-o e acrescente uma linha em `preview/modules.ts`.
- `originals/`: 20 componentes próprios. Depois de editar, rode `npm run originals:build`.

`NEXT_PUBLIC_DERIVED_FORMATS=false` no build desliga JSX e HTML para os itens do Shadcnblocks.

## Publicar no GitHub Pages

1. Em **Settings → Pages**, escolha **GitHub Actions** em **Source**.
2. Em **Actions → Site**, clique em **Run workflow**.

Depois disso, cada push no branch padrão publica o site, e o catálogo é renovado todo dia.

## Antes de publicar

Leia os [termos](https://www.shadcnblocks.com/terms) completos e confirme com o Shadcnblocks o uso como diretório, sobretudo as versões JSX e HTML.

## Licença

O código deste projeto e os originais são MIT. `public/originals` inclui componentes do [shadcn/ui](https://github.com/shadcn-ui/ui), também MIT. Os componentes do Shadcnblocks pertencem a eles e não fazem parte deste repositório.
