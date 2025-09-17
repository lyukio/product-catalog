import { initTRPC } from "@trpc/server";

const t = initTRPC.create();

export const appRouter = t.router({
  hello: t.procedure.query(() => {
    return { message: "hello from stub" };
  }),
});

export type AppRouter = typeof appRouter;
