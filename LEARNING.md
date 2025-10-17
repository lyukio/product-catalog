# Learnings

## SWR (Stale-While-Revalidate) and React Query
These are libraries that emerged to solve the following pain point: “How can I make HTTP requests in React in a scalable way, with caching, automatic updates, retries, and without rewriting useEffect on every page?”

SWR = minimalist, plug & play, great for simple data fetching (especially in Next.js).
React Query = Swiss army knife, covers virtually all data fetching scenarios in React.

> **Note:** Unlike Redux, which is used to manage global state (of any kind: UI, local data, theme, cart, filters, modal open, etc).

### SWR
✅ Advantages
- Natural integration with Next.js (Vercel itself recommends it).
- Super simple API — usually just useSWR(key, fetcher).
- Great for reading data (GET queries).
- Automatic revalidation when focusing the tab or reconnecting to the internet.
- Global cache by key.

❌ Disadvantages
- Not as powerful for mutations (POST, PUT, DELETE) — requires a bit more manual code.
- Less fine-grained control than React Query.
- Slightly smaller community than React Query.

### React Query
✅ Advantages
- More complete than SWR — robust support for queries and mutations.
- Powerful cache tools (invalidate, refetch, background updates).
- Fine control over stale time, retry, pagination, infinite scroll, etc.
- Great devtools (visual cache debugging).
- Huge community, widely used in large projects.

❌ Disadvantages
- More verbose than SWR — steeper learning curve.
- Can be “overkill” for small projects.
- Adds more bundle size

> **PS:** cansei de escrever em inglês, gasta mais o cérebro asghughusgashuas

## Local State (estado local)
- useState: usei para controlar informações que pertencem a um único componente (ex: produtos carregados, loading, error).
- useEffect: usei para disparar efeitos colaterais (ex: carregar produtos ao montar o componente).
- Entendi que estado local é isolado → cada componente gerencia apenas o que ele precisa.

## Hooks
- Comecei a criar hooks customizados para isolar lógica de dados (ex: useProducts, que por sua vez tem um useEffect).
- Vantagem: separa “lógica de busca” da “lógica de apresentação” → facilita testes, reuso e leitura.

## Estrutura de Pastas
- lib/: coloquei funções utilitárias, lógicas de acesso a dados (getProducts) e os mocks até então.
    - Objetivo: não poluir componentes, centralizar regras de negócio.
- api/: usei o App Router do Next.js para simular endpoints reais (/api/products e /api/products/[id]).
- types/: onde coloquei as tipagens. Até então, criei tipagem de `product` para ser importada no hook de useProducts

## Cliente TRPC + React Query
- Criei um client.ts que configura React Query e TRPC.
- Aprendi que:
    - React Query resolve estado assíncrono (cache, refetch, mutations).
    - TRPC dá tipagem end-to-end, mas por enquanto estou só simulando o backend.
- Esse client.ts é como um ponto único para consumir APIs → padrão comum em projetos grandes.

## Context API
Usado esse conceito no arquivo `src/context/CartContext.tsx`.
É uma forma nativa de compartilhar estado global entre componentes sem precisar passar via props
O conceito de Provider não é ser um componente visual, ele é um **componente de contexto**, ou seja, só serve para "guardar estado" e disponibilizar funções/valores para toda a árvore de componentes abaixo dele.
Resumindo:
Pensa assim:
- Componente visual → Navbar, ProductCard, Button, etc.
- Provider → uma “caixa invisível” que envolve sua UI e injeta dados/funções.

### Itens usados
`"use client"` → necessário no Next.js para usar hooks (`useState`, `useContext`), pois esse código roda no cliente (navegador).
`createContext` → cria o “armazém global”.
`useContext` → serve para consumir esse armazém.
`ReactNode` → tipo genérico que representa qualquer coisa renderizável no React (componentes, textos, elementos etc).
`Product` → tipagem dos produtos (nome, id, preço etc).

## Diferença entre <a> e <Link> do Next.js
- O <a href="/products"> que você usou faz um reload da página inteira (igual qualquer site tradicional).
- O Link do next/link é especial: ele não recarrega a página, apenas troca de rota mantendo o estado React ativo (como o carrinho, por exemplo).
- Além disso, o Link pode fazer pré-carregamento automático da página alvo, deixando a navegação instantânea.