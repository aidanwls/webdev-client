"use client";
import { useState } from "react";
import * as client from "./client";

export default function ConnectionStatus() {
  const [status, setStatus] = useState<client.ConnectionStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const readStatus = async () => {
    try {
      setStatus(await client.fetchConnectionStatus());
      setError(null);
    } catch {
      setStatus(null);
      setError("Unable to reach the server. Is webdev-server running?");
    }
  };
  const connected = status?.readyState === 1;
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Express reads <code>DATABASE_CONNECTION_STRING</code> from its{" "}
        <code>.env</code> and falls back to the local server. This checks whether
        Mongoose is connected.
      </p>
      <button
        type="button"
        id="wd-lab6-read-connection"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
        onClick={readStatus}
      >
        Read connection status
      </button>
      {!status && !error && (
        <p className="mt-2 text-sm text-neutral-500">Click to read the connection status.</p>
      )}
      {status && (
        <p
          id="wd-lab6-connection-status"
          className={`mt-2 rounded px-3 py-2 text-sm ${
            connected ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {status.state} to <b>{status.database}</b> on{" "}
          {status.remote ? "MongoDB Atlas" : status.host}
        </p>
      )}
      {error && (
        <p id="wd-lab6-connection-error" className="mt-2 rounded bg-red-100 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
