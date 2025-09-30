import { appRouter, createTRPCContext } from "@athlon/api";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch"; // ✅ Import fetchRequestHandler
import { type NextRequest, NextResponse } from "next/server";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, trpc-accept, x-trpc-source", // ✅ Add trpc-accept and x-trpc-source
  "Access-Control-Allow-Credentials": "true",
};

const createContext = async (req: NextRequest) => {
  return createTRPCContext({
    headers: req.headers,
  });
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

const handler = async (req: NextRequest) => {
  const response = await fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: () => createContext(req),
    onError:
      process.env.NODE_ENV === "development"
        ? ({ path, error }) => {
            console.error(
              `❌ tRPC failed on ${path ?? "<no-path>"}: ${error.message}`,
            );
          }
        : undefined,
  });

  // Important: apply CORS headers to the response
  for (const [key, value] of Object.entries(CORS_HEADERS)) {
    response.headers.set(key, value);
  }

  return response;
};

export { handler as GET, handler as POST };

//import { appRouter, createTRPCContext } from "@athlon/api";
//import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
//import { type NextRequest } from "next/server";

/**
 * This wraps the `createTRPCContext` helper and provides the required context for the tRPC API when
 * handling a HTTP request (e.g. when you make requests from Client Components).
 */
//const createContext = async (req: NextRequest) => {
//return createTRPCContext({
//headers: req.headers,
//});
//};

//const handler = (req: NextRequest) =>
//fetchRequestHandler({
//endpoint: "/api/trpc",
//req,
//router: appRouter,
//createContext: () => createContext(req),
//onError:
//process.env.NODE_ENV === "development"
//? ({ path, error }) => {
//console.error(
//`❌ tRPC failed on ${path ?? "<no-path>"}: ${error.message}`,
//);
//}
//: undefined,
//});

//export { handler as GET, handler as POST };
