import { QueryClient } from "@tanstack/react-query";
import { createTRPCReact, httpBatchLink } from "@trpc/react-query";
import { inferRouterOutputs } from "@trpc/server";
import type { AppRouter } from "@/server/router"; // tipo do backend

// 1️⃣ Cria a instância do TRPC com tipagem do backend
export const trpc = createTRPCReact<AppRouter>();

// 2️⃣ Tipo auxiliar para obter retorno das queries/mutations
export type RouterOutput = inferRouterOutputs<AppRouter>;

// 3️⃣ QueryClient do React Query com opções globais
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutos
      retry: false,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
});

// 4️⃣ Cliente TRPC para fazer requisições HTTP
export const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: "/api/trpc", // URL do endpoint tRPC
      headers() {
        // exemplo: pegar token do localStorage
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
        return {
          authorization: token ? `Bearer ${token}` : "",
        };
      },
    }),
  ],
});
