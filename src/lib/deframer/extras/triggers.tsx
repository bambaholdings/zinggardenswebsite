"use client";

// Triggers: The original runtime's "show this when…" rules (after a delay, past a scroll
// depth, on exit intent, for certain cookies / URL params / pages / dates /
// event history). Generated code declares one with createTrigger(), mounts a
// <TriggerSubscription> next to the element it controls and reads
// useTriggers().hasTriggered(id) to pick the triggered variant.
//
// One TriggerState lives per browser tab (the original runtime keeps it in the page root);
// on the server nothing ever triggers.

import { startTransition, useContext, useEffect, useInsertionEffect, useMemo, useRef, useState, useCallback } from "react";
import { RouterContext, type RouterApi } from "../contexts";
import { fillPath } from "../route-paths";

type Operator = "and" | "or";
type KeyRule = { key?: string; type: "set" | "not-set" | "equals"; value?: string };
type RouteRule = { route?: { webPageId: string; pathVariables?: Record<string, string> }; wildcard?: boolean };
type Condition =
  | { type: "delay"; delayType?: "site" | "page"; delayMs: number; operator?: Operator }
  | { type: "scrollPercentage"; scrollPercentage: number; operator?: Operator }
  | { type: "exit"; exitType: "all" | "visibilitychange" | "mouseleave"; operator?: Operator };
type HistoryRule = { eventType: string; eventId?: string; ruleType?: "seen" | "notSeen"; withinMs?: number };

export interface Trigger {
  interactions: Condition[];
  trackingId?: string;
  cookies?: { operator: Operator; rules: KeyRule[] };
  urlParams?: { operator: Operator; rules: KeyRule[] };
  pageCount?: number;
  includeRoutes?: RouteRule[];
  excludeRoutes?: RouteRule[];
  schedule?: { startAt?: string; startAtOffset?: string; endAt?: string; endAtOffset?: string };
  eventHistory?: HistoryRule[];
}

type Payload = { type: "exit"; exitType: string } | { type: "scrollPercentage" };

// ---------------------------------------------------------------------------
// Event history (clicks, form submits, earlier trigger invocations), persisted
// in localStorage so "has seen X" rules work across visits.

const HISTORY_KEY = "trigger-history:v1";
const HISTORY_VERSION = 1;
/** `<eventType>:<eventId>` keys some trigger's eventHistory rule asks about. */
const trackedEvents = new Set<string>();
const historyKey = (type: string, id: string) => `${type}:${id}`;

function parseHistory(raw: string | null): Map<string, number> | undefined {
  try {
    const parsed = raw ? JSON.parse(raw) : undefined;
    return parsed?.version === HISTORY_VERSION && parsed.events ? new Map(Object.entries(parsed.events)) : undefined;
  } catch {
    return undefined;
  }
}

class TriggerHistory {
  private events = new Map<string, number>();
  private flushTimer = 0;

  constructor() {
    this.merge(parseHistory(safeStorage()?.getItem(HISTORY_KEY) ?? null));
    document.addEventListener("framer:click", (event) => this.record("click", (event as CustomEvent).detail?.trackingId));
    document.addEventListener("framer:formsubmit", (event) => this.record("form_submit", (event as CustomEvent).detail?.trackingId));
    window.addEventListener("storage", (event) => event.key === HISTORY_KEY && this.merge(parseHistory(event.newValue)));
  }

  private merge(incoming: Map<string, number> | undefined) {
    for (const [key, at] of incoming ?? []) if ((this.events.get(key) ?? 0) < at) this.events.set(key, at);
  }

  record(type: string, id: string | undefined) {
    if (!id || !trackedEvents.has(historyKey(type, id))) return;
    this.events.set(historyKey(type, id), Date.now());
    window.clearTimeout(this.flushTimer);
    this.flushTimer = window.setTimeout(() => {
      try {
        safeStorage()?.setItem(HISTORY_KEY, JSON.stringify({ version: HISTORY_VERSION, events: Object.fromEntries(this.events) }));
      } catch {}
    }, 250);
  }

  hasSeen(type: string, id: string | undefined, withinMs?: number) {
    const at = id ? this.events.get(historyKey(type, id)) : undefined;
    if (at === undefined) return false;
    return !withinMs || at + withinMs >= Date.now();
  }
}

function safeStorage(): Storage | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

// ---------------------------------------------------------------------------
// Rule evaluation

function scrollPercentage() {
  return (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100 || 0;
}

function matchesKeyRules(group: { operator: Operator; rules: KeyRule[] }, read: (key: string) => string | null | undefined) {
  if (group.rules.length === 0) return true;
  const test = (rule: KeyRule) => {
    if (!rule.key) return false;
    const value = read(rule.key);
    if (rule.type === "set") return value != null;
    if (rule.type === "not-set") return value == null;
    return value === rule.value;
  };
  return group.operator === "and" ? group.rules.every(test) : group.rules.some(test);
}

function readCookie(key: string): string | undefined {
  for (const cookie of document.cookie.split(";")) {
    const trimmed = cookie.trim();
    if (trimmed.startsWith(`${key}=`)) return trimmed.slice(key.length + 1);
  }
  return undefined;
}

/** A trigger with nothing that could ever fire it (only `trigger_invoke` history rules don't count). */
function isEmptyTrigger(trigger: Trigger) {
  return (
    trigger.interactions.length === 0 &&
    !trigger.cookies?.rules.length &&
    !trigger.urlParams?.rules.length &&
    !trigger.pageCount &&
    !trigger.includeRoutes?.length &&
    !trigger.excludeRoutes?.length &&
    !trigger.schedule?.startAt &&
    !trigger.schedule?.endAt &&
    !trigger.eventHistory?.some((rule) => rule.eventType !== "trigger_invoke")
  );
}

function debounce(callback: () => void, ms: number) {
  let timer = 0;
  return () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(callback, ms);
  };
}

type Emit = (payload: Payload) => void;

/** Shared DOM listeners, installed while at least one pending trigger needs them. */
const listeners: Record<"exit" | "scrollPercentage", (emit: Emit) => () => void> = {
  exit(emit) {
    const onVisibility = () => document.hidden && emit({ type: "exit", exitType: "visibilitychange" });
    const onLeave = () => emit({ type: "exit", exitType: "mouseleave" });
    document.addEventListener("visibilitychange", onVisibility);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  },
  scrollPercentage(emit) {
    const onScroll = debounce(() => emit({ type: "scrollPercentage" }), 100);
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  },
};

interface Entry {
  status: "pending" | "triggered" | "inactive";
  targetId: string;
  trigger: Trigger;
  callback?: () => void;
  cleanups: Set<() => void>;
}

class TriggerState {
  private entries = new Map<string, Entry>();
  private events = new Map<string, { handlers: Set<Emit>; stop: () => void }>();
  private delays = new Map<string, number>();
  private listeners = new Set<() => void>();
  private startedAt = Date.now();
  private routeChangedAt = Date.now();
  private maxScroll = scrollPercentage();
  private visitedPages = new Set<string>();
  private currentPath: string | undefined;
  readonly history = new TriggerHistory();
  router: RouterApi | undefined;

  get invoked(): Set<string> {
    return new Set([...this.entries].filter(([, entry]) => entry.status === "triggered").map(([id]) => id));
  }

  onInvoke(listener: () => void) {
    this.listeners.add(listener);
    return () => void this.listeners.delete(listener);
  }

  routeChanged(path: string) {
    if (path === this.currentPath) return;
    this.currentPath = path;
    this.visitedPages.add(path);
    this.routeChangedAt = Date.now();
    for (const [id, entry] of this.entries) if (entry.status === "pending") this.evaluateAndInvoke(id);
  }

  subscribe(triggerId: string, targetId: string, trigger: Trigger, callback: () => void) {
    if (isEmptyTrigger(trigger)) return () => {};
    const entry = this.entries.get(triggerId) ?? { status: "pending", targetId, trigger, cleanups: new Set() };
    if (entry.status === "triggered") return () => {};
    Object.assign(entry, { callback, status: "pending" });
    this.entries.set(triggerId, entry);
    if (this.evaluate(triggerId)) this.invoke(triggerId);
    else this.watch(triggerId);
    return () => this.unsubscribe(triggerId);
  }

  private unsubscribe(triggerId: string) {
    const entry = this.entries.get(triggerId);
    if (!entry || entry.status === "triggered") return;
    entry.callback = undefined;
    entry.status = "inactive";
    window.clearTimeout(this.delays.get(triggerId));
    this.delays.delete(triggerId);
    for (const cleanup of entry.cleanups) cleanup();
    entry.cleanups.clear();
  }

  invoke(triggerId: string, { callCallback = true } = {}) {
    const entry = this.entries.get(triggerId);
    if (!entry || entry.status !== "pending") return;
    entry.status = "triggered";
    for (const listener of this.listeners) listener();
    if (callCallback) {
      entry.callback?.();
      this.history.record("trigger_invoke", entry.targetId);
    }
  }

  private evaluateAndInvoke(triggerId: string, payload?: Payload) {
    if (this.evaluate(triggerId, payload)) this.invoke(triggerId);
  }

  /** Static rules must all pass; interactions chain left to right with each one's and/or operator. */
  private evaluate(triggerId: string, payload?: Payload): boolean {
    const entry = this.entries.get(triggerId)!;
    if (entry.status === "triggered") return true;
    if (!this.staticRulesPass(entry.trigger)) return false;
    const [first, ...rest] = entry.trigger.interactions;
    if (!first) return true;
    let result = this.conditionHolds(first, payload);
    let operator = first.operator;
    for (const condition of rest) {
      const holds = this.conditionHolds(condition, payload);
      result = operator === "or" ? result || holds : result && holds;
      operator = condition.operator;
    }
    return result;
  }

  private conditionHolds(condition: Condition, payload?: Payload): boolean {
    switch (condition.type) {
      case "delay":
        return Date.now() - (condition.delayType === "site" ? this.startedAt : this.routeChangedAt) >= condition.delayMs;
      case "scrollPercentage":
        this.maxScroll = Math.max(this.maxScroll, scrollPercentage());
        return this.maxScroll >= condition.scrollPercentage;
      case "exit":
        if (payload?.type !== "exit") return false;
        return condition.exitType === "all" ? !!payload.exitType : payload.exitType === condition.exitType;
    }
  }

  private staticRulesPass(trigger: Trigger): boolean {
    if (trigger.cookies && !matchesKeyRules(trigger.cookies, readCookie)) return false;
    if (trigger.urlParams) {
      const params = new URLSearchParams(window.location.search);
      if (!matchesKeyRules(trigger.urlParams, (key) => params.get(key))) return false;
    }
    if (trigger.pageCount && this.visitedPages.size < trigger.pageCount) return false;
    if (!this.routeRulesPass(trigger.includeRoutes, trigger.excludeRoutes)) return false;
    const { schedule } = trigger;
    const now = new Date();
    if (schedule?.startAt && new Date(`${schedule.startAt}${schedule.startAtOffset ?? ""}`) > now) return false;
    if (schedule?.endAt && new Date(`${schedule.endAt}${schedule.endAtOffset ?? ""}`) < now) return false;
    for (const rule of trigger.eventHistory ?? []) {
      const seen = this.history.hasSeen(rule.eventType, rule.eventId, rule.withinMs);
      if (rule.ruleType === "seen" ? !seen : seen) return false;
    }
    return true;
  }

  private routeRulesPass(include: RouteRule[] | undefined, exclude: RouteRule[] | undefined): boolean {
    if (!include?.length && !exclude?.length) return true;
    const current = this.currentPath;
    if (!current) return false;
    const matches = (rule: RouteRule) => {
      if (!rule.route) return false;
      const target = this.pathOf(rule.route.webPageId, rule.route.pathVariables);
      return rule.wildcard ? current.startsWith(target) : current === target;
    };
    if (exclude?.some(matches)) return false;
    if (include?.some(matches)) return true;
    return !include?.length;
  }

  pathOf(routeId: string, variables?: Record<string, string>): string {
    const path = this.router?.getRoute(routeId)?.path;
    if (!path) return "";
    return variables ? fillPath(path, variables) : path;
  }

  /** Arm timers / listeners for the conditions that can become true later. */
  private watch(triggerId: string) {
    const entry = this.entries.get(triggerId);
    if (!entry || entry.status !== "pending") return;
    for (const condition of entry.trigger.interactions) {
      if (condition.type === "delay") {
        const since = condition.delayType === "site" ? this.startedAt : this.routeChangedAt;
        window.clearTimeout(this.delays.get(triggerId));
        this.delays.set(triggerId, window.setTimeout(() => this.evaluateAndInvoke(triggerId), since + condition.delayMs - Date.now()));
      } else {
        this.listen(condition.type, triggerId, entry);
      }
    }
  }

  private listen(event: "exit" | "scrollPercentage", triggerId: string, entry: Entry) {
    const handler: Emit = (payload) => entry.status === "pending" && this.evaluateAndInvoke(triggerId, payload);
    let shared = this.events.get(event);
    if (!shared) {
      const handlers = new Set<Emit>();
      shared = { handlers, stop: listeners[event]((payload) => handlers.forEach((h) => h(payload))) };
      this.events.set(event, shared);
    }
    shared.handlers.add(handler);
    entry.cleanups.add(() => {
      const current = this.events.get(event);
      if (!current) return;
      current.handlers.delete(handler);
      if (current.handlers.size > 0) return;
      this.events.delete(event);
      current.stop();
    });
  }
}

let triggerState: TriggerState | undefined;

/** The tab's TriggerState (null on the server), kept informed of the current route. */
function useTriggerState(): TriggerState | null {
  const router = useContext(RouterContext);
  const state = typeof window === "undefined" ? null : (triggerState ??= new TriggerState());
  const path = router ? (router.getRoute(router.currentRouteId)?.path ?? "") : "";
  const filledPath = path && router ? fillPath(path, router.currentPathVariables) : path;
  useEffect(() => {
    if (!state) return;
    state.router = router;
    if (filledPath) state.routeChanged(filledPath);
  }, [state, router, filledPath]);
  return state;
}

// ---------------------------------------------------------------------------
// Public API

/** Declares a trigger (module scope in generated code) and registers its event-history rules for tracking. */
export function createTrigger<T extends Trigger>(input: T): T {
  if (typeof window === "undefined") return input;
  for (const rule of input.eventHistory ?? []) if (rule.eventId) trackedEvents.add(historyKey(rule.eventType, rule.eventId));
  return input;
}

/** Calls `callback` once when the trigger's rules are met (or marks it triggered when fired externally). */
export function TriggerSubscription({
  triggerId,
  targetId,
  trigger,
  callback,
  triggeredExternally,
}: {
  triggerId: string;
  targetId: string;
  trigger: Trigger;
  callback?: () => void;
  triggeredExternally?: boolean;
}) {
  const state = useTriggerState();
  const latest = useRef(callback);
  useInsertionEffect(() => {
    latest.current = callback;
  }, [callback]);
  const stableCallback = useCallback(() => latest.current?.(), []);
  useEffect(() => state?.subscribe(triggerId, targetId, trigger, stableCallback), [state, triggerId, targetId, trigger, stableCallback]);
  useEffect(() => {
    if (triggeredExternally) state?.invoke(triggerId, { callCallback: false });
  }, [state, triggerId, triggeredExternally]);
  return null;
}

/** `hasTriggered(triggerId)` for the variant switches generated code renders. */
export function useTriggers(): { hasTriggered(triggerId: string): boolean } {
  const state = useTriggerState();
  // Always start empty so the hydration render matches the server.
  const [invoked, setInvoked] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    if (!state) return;
    const sync = () => startTransition(() => setInvoked(state.invoked));
    sync();
    return state.onInvoke(sync);
  }, [state]);
  return useMemo(() => ({ hasTriggered: (triggerId: string) => invoked.has(triggerId) }), [invoked]);
}
