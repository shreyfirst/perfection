import { $cenv } from "@olive/env/client";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { api } from "../lib/api-client";

export const Route = createFileRoute("/")({ component: App });

function App() {
  const healthQuery = useQuery(api.health.queryOptions());

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <img
        alt="Olive"
        className="mb-8 h-32 w-32"
        height={128}
        src="/logo-icon.png"
        width={128}
      />
      <h1 className="mb-4 font-bold text-4xl text-white">
        Welcome to {$cenv.PUBLIC_APP_NAME ?? "Olive"}
      </h1>
      <p className="text-gray-400 text-lg">
        Edit{" "}
        <code className="rounded bg-slate-700 px-2 py-1 text-cyan-400">
          src/routes/index.tsx
        </code>{" "}
        to get started.
      </p>
      <div className="mt-8 rounded-lg bg-slate-800 p-4">
        <h2 className="mb-2 font-semibold text-white">API Health</h2>
        {healthQuery.isLoading && <p className="text-gray-400">Loading...</p>}
        {healthQuery.isError && (
          <p className="text-red-400">Error: {healthQuery.error.message}</p>
        )}
        {healthQuery.data && (
          <div className="space-y-1 text-sm">
            <p className="text-green-400">Status: {healthQuery.data.status}</p>
            <p className="text-gray-400">Version: {healthQuery.data.version}</p>
          </div>
        )}
      </div>
    </div>
  );
}
