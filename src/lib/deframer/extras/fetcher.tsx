"use client";

// <Fetcher>: The original runtime's "Fetch" data binding. Each request GETs a JSON URL, picks
// a value by key path and hands the values to the render-prop child. The server
// render (and hydration) shows every request's fallback value; responses are
// cached per URL and refetched once their cache duration has passed.

import { cloneElement, forwardRef, isValidElement, useDeferredValue, useEffect, useMemo, useState, type ReactNode } from "react";

export interface FetchRequest {
  url: string;
  credentials?: RequestCredentials;
  /** Seconds a response stays fresh (at least 5). */
  cacheDuration?: number;
  resultKeyPath: string;
  resultOutputType: "string" | "color" | "boolean" | "number" | "link" | "image";
  fallbackValue?: unknown;
  errorFallbackValue?: unknown;
}

type Status = "loading" | "success" | "error";
type CacheEntry = { status: Status; data?: unknown; error?: unknown; at: number; pending?: Promise<void> };

const MIN_CACHE_MS = 5000;
const cache = new Map<string, CacheEntry>();
const subscribers = new Map<string, Set<() => void>>();

const cacheKey = (request: FetchRequest) => `${request.credentials}:${request.url}`;

function isValidURL(url: unknown): url is string {
  if (typeof url !== "string") return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

function notify(key: string) {
  subscribers.get(key)?.forEach((callback) => callback());
}

function fetchRequest(request: FetchRequest) {
  const key = cacheKey(request);
  const existing = cache.get(key);
  const fresh = existing && existing.status !== "loading" && Date.now() < existing.at + Math.max((request.cacheDuration ?? 0) * 1000, MIN_CACHE_MS);
  if (existing?.pending || fresh) return;
  const entry: CacheEntry = existing ?? { status: "loading", at: 0 };
  entry.pending = (async () => {
    try {
      const response = await fetch(request.url, { method: "GET", credentials: request.credentials });
      if (!response.ok) throw new Error("Invalid Response Status");
      Object.assign(entry, { status: "success", data: await response.json(), error: undefined, at: Date.now() });
    } catch (error) {
      Object.assign(entry, { status: "error", data: undefined, error, at: Date.now() });
    } finally {
      entry.pending = undefined;
      notify(key);
    }
  })();
  cache.set(key, entry);
}

function valueAtPath(input: unknown, path: string): unknown {
  if (path === "") return input;
  let current: any = input;
  for (const part of path.split(/[.[\]]+/u).filter(Boolean)) {
    if (!current || typeof current !== "object") return undefined;
    current = current[part];
  }
  return current;
}

function isValidResult(type: FetchRequest["resultOutputType"], value: unknown) {
  switch (type) {
    case "string": return typeof value === "string" || typeof value === "number";
    case "color": return typeof value === "string";
    case "boolean": return typeof value === "boolean";
    case "number": return typeof value === "number" || (typeof value === "string" && !Number.isNaN(Number(value)));
    case "link":
    case "image": return isValidURL(value);
    default: return false;
  }
}

function resultFor(request: FetchRequest): { status: Status; value: unknown; error?: string } {
  const entry = cache.get(cacheKey(request));
  if (!entry || entry.status === "loading") return { status: "loading", value: request.fallbackValue };
  const errorValue = request.errorFallbackValue !== undefined ? request.errorFallbackValue : request.fallbackValue;
  if (entry.status === "error") return { status: "error", value: errorValue, error: String(entry.error) };
  const value = valueAtPath(entry.data, request.resultKeyPath);
  if (value === undefined) {
    return { status: "success", value: errorValue, error: `Error: Key '${request.resultKeyPath}' not found in response` };
  }
  if (!isValidResult(request.resultOutputType, value)) {
    return { status: "success", value: errorValue, error: `Error: Resolved value '${value}' is not valid for type '${request.resultOutputType}'` };
  }
  return { status: "success", value };
}

function useFetchRequests(requests: FetchRequest[], disabled: boolean) {
  const [, setVersion] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    if (disabled) return;
    const rerender = () => setVersion((v) => v + 1);
    const keys = requests.filter((request) => isValidURL(request.url)).map((request) => {
      const key = cacheKey(request);
      if (!subscribers.has(key)) subscribers.set(key, new Set());
      subscribers.get(key)!.add(rerender);
      fetchRequest(request);
      return key;
    });
    // Poll so expired responses refresh while the component stays mounted.
    const shortest = Math.min(...requests.map((r) => Math.max((r.cacheDuration ?? 0) * 1000, MIN_CACHE_MS)));
    const interval = Number.isFinite(shortest) ? window.setInterval(() => requests.forEach(fetchRequest), shortest) : 0;
    rerender();
    return () => {
      window.clearInterval(interval);
      keys.forEach((key) => subscribers.get(key)?.delete(rerender));
    };
  }, [requests, disabled]);

  const results: ReturnType<typeof resultFor>[] = !mounted || disabled ? requests.map((request) => ({ status: "loading" as Status, value: request.fallbackValue })) : requests.map(resultFor);
  const status: Status = results.some((r) => r.status === "error") ? "error" : results.some((r) => r.status === "loading") ? "loading" : "success";
  const data = results.map((r) => r.value);
  const key = JSON.stringify([status, data]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const snapshot = useMemo(() => ({ status, data }), [key]);
  // Binding resolution falls back without changing the response's status.
  // Report errors after commit, once per changed result snapshot, as the
  // original request observer does; rendering itself must not log them.
  useEffect(() => {
    if (!mounted || disabled || results.some(result => result.status === "loading")) return;
    const errors = results.flatMap(result => result.error ? [result.error] : []);
    if (errors.length) console.error("Fetch failed: " + errors.join("\n"));
  }, [snapshot, mounted, disabled]);
  return useDeferredValue(snapshot);
}

export const Fetcher = forwardRef<unknown, { requests: FetchRequest[]; disabled?: boolean; children: (data: unknown[], status: Status) => ReactNode; [prop: string]: any }>(
  function Fetcher({ requests, disabled = false, children, ...rest }, ref) {
    const { data, status } = useFetchRequests(requests, disabled);
    const element = children(data, status);
    return isValidElement(element) ? cloneElement(element as any, ref ? { ...rest, ref } : rest) : (element as any);
  },
);
