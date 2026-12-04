<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Identidade visual

- Paleta "Argila & Sálvia" em `src/app/globals.css` (`@theme`): `paper`, `surface`, `ink`, `ink-soft`, `line`, `clay`/`clay-deep`/`clay-hover`/`clay-tint`, `sage`/`sage-deep`/`sage-tint`, `sand`/`sand-tint`.
- `clay-deep` (#974e34) é a cor de texto e de botões (contraste AA); `clay` (#c67b5c) e `sage` (#7e9b82) são decorativas.
- Logotipo "Fita": S de traço contínuo com gradiente clay → sage, em `src/Components/Logo`. Use `<Logo idPrefix="..." />` com um `idPrefix` único por instância (o gradiente é referenciado por id).
- Favicon em `src/app/icon.svg`.

## Estrutura do site

- A home é a landing: hero + seções `#projetos`, `#experiencia`, `#formacao`, `#habilidades` (componentes em `src/Components/Sections`) + chamada para certificados e contato.
- Páginas próprias: `/screens/About`, `/screens/Certifications`, `/screens/Contact` e o catálogo completo em `/screens/Projects`.
- As rotas antigas `/screens/Experiences`, `/screens/Training` e `/screens/Habilities` redirecionam para as âncoras (ver `next.config.ts`).
- Conteúdo compartilhado entre seções e páginas fica em `src/data` (projetos, experiências, formação, habilidades).
