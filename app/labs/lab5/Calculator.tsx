"use client";
import { useState } from "react";

const OPERATIONS = [
  { value: "add", label: "+" },
  { value: "subtract", label: "-" },
  { value: "multiply", label: "×" },
  { value: "divide", label: "÷" },
];
export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const canCalculate = a.trim() !== "" && b.trim() !== "";
  const calculate = async () => {
    const params = new URLSearchParams({ a, b, operation });
    const response = await fetch(`/api/lab5/calculator?${params}`);
    const data = await response.json();
    if (!response.ok) {
      setResult(null);
      setError(data.error ?? `HTTP ${response.status}`);
      return;
    }
    setError(null);
    setResult(data.result);
  };
  return (
    <div id="wd-calculator-next-web-api">
      <h3 className="text-xl font-bold">Calculator (Next.js Web API)</h3>
      <div className="my-3">
        <label htmlFor="wd-calculator-a">A: </label>
        <input
          id="wd-calculator-a"
          type="number"
          placeholder="A"
          className="w-60 rounded border border-gray-300 px-3 py-2"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
      </div>
      <div className="my-3">
        <label htmlFor="wd-calculator-b">B: </label>
        <input
          id="wd-calculator-b"
          type="number"
          placeholder="B"
          className="w-60 rounded border border-gray-300 px-3 py-2"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
      </div>
      <div className="my-3">
        <label htmlFor="wd-calculator-operation">Operation: </label>
        <select
          id="wd-calculator-operation"
          className="rounded border border-gray-300 px-3 py-2"
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
        >
          {OPERATIONS.map((op) => (
            <option key={op.value} value={op.value}>
              {op.label}
            </option>
          ))}
        </select>
      </div>
      <button
        id="wd-calculator-calculate"
        type="button"
        className="rounded bg-blue-600 px-5 py-2 text-white disabled:opacity-50"
        disabled={!canCalculate}
        onClick={calculate}
      >
        Calculate
      </button>
      {result !== null && (
        <p id="wd-calculator-result" className="mt-3">
          Result: <b>{result}</b>
        </p>
      )}
      {error && (
        <p
          id="wd-calculator-error"
          className="mt-3 rounded bg-red-100 px-3 py-2 text-red-800"
        >
          {error}
        </p>
      )}
    </div>
  );
}
