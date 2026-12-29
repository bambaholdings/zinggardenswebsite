"use client";

// The original runtime's legacy data APIs, still imported by hand-written overrides and code
// components: `Data({...})` stores, `createStore` (the override store the original runtime serves
// as the shared store module, built on Data), `ObservableObject` /
// `PropertyStore`, the `DataObserver` that re-renders on store writes, `createData`
// (keyed hook stores) and `WithOverride` (the original runtime X overrides: a function or object
// of props merged onto a layer).
//
// On a published site no DataObserver is mounted (PageRoot only adds it in the editor),
// so `useObserveData()` is false and stores fall back to their own React state.

import { Component, createContext, useContext, useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { Color } from "./content-color";
import { DataObserverContext } from "./contexts";

type Change<T> = { value: T };
type Observer<T = any> = (change: Change<T>) => void;

interface Internals {
  initial: Record<string, unknown>;
  observers: Set<Observer>;
}

const internals = new WeakMap<object, Internals>();

function notify(store: object): void {
  const observers = internals.get(store)?.observers;
  // A copy: an observer may cancel itself (or others) while being called.
  if (observers) for (const observer of [...observers]) observer({ value: store });
}

/**
 * A plain object whose writes notify its observers. A write notifies when the
 * value changed, and always for objects and arrays (they may have been mutated in
 * place); deleting a key notifies too. Methods are called with the store as `this`.
 */
export const ObservableObject = Object.assign(
  function ObservableObject<T extends object = Record<string, any>>(initial: Partial<T> = {}): T {
    const store: T = new Proxy({} as T, {
      set(target: any, key, value) {
        const changed = target[key] === undefined || target[key] !== value || (value !== null && typeof value === "object");
        target[key] = value;
        if (changed) notify(store);
        return true;
      },
      get(target, key, receiver) {
        const value = Reflect.get(target, key, receiver);
        return typeof value === "function" ? value.bind(receiver) : value;
      },
      deleteProperty(target, key) {
        const result = Reflect.deleteProperty(target, key);
        notify(store);
        return result;
      },
    });
    internals.set(store, { initial: initial as Record<string, unknown>, observers: new Set() });
    Object.assign(store, initial);
    return store;
  },
  {
    /** Subscribe to writes; returns a function that cancels the subscription (once). */
    addObserver<T extends object>(store: T, observer: Observer<T>): () => void {
      const observers = internals.get(store)?.observers;
      observers?.add(observer);
      return () => void observers?.delete(observer);
    },
    /** Back to the initial values: keys the initial object set are restored, others deleted. */
    resetObject(store: object): void {
      const initial = internals.get(store)?.initial ?? {};
      for (const key of Object.keys(store)) {
        const value = Object.prototype.hasOwnProperty.call(initial, key) ? initial[key] : undefined;
        if (value !== undefined) (store as any)[key] = value;
        else delete (store as any)[key];
      }
    },
  },
);

const dataStores: object[] = [];

/**
 * A shared store: `const data = Data({ count: 0 })`, read `data.count`, write
 * `data.count = 1`. Every store is registered, so a DataObserver can watch them all
 * and `Data.reset()` returns them all to their initial values.
 */
export const Data = Object.assign(
  function Data<T extends object = Record<string, any>>(initial: Partial<T> = {}): T {
    const store = ObservableObject<T>(initial);
    dataStores.push(store);
    return store;
  },
  {
    _stores: dataStores,
    addData(store: object): void {
      dataStores.push(store);
    },
    addObserver: ObservableObject.addObserver,
    reset(): void {
      for (const store of dataStores) ObservableObject.resetObject(store);
    },
  },
);

/** Deprecated alias of ObservableObject. */
export const PropertyStore = Object.assign(
  function PropertyStore<T extends object = Record<string, any>>(initial: Partial<T> = {}): T {
    return ObservableObject<T>(initial);
  },
  { addObserver: ObservableObject.addObserver },
);

/** True when rendered under a DataObserver (legacy Data stores are being tracked). */
export function useObserveData(): boolean {
  return !Number.isNaN(useContext(DataObserverContext).update);
}

/**
 * Re-renders its subtree (once per frame at most) whenever any Data store changes,
 * and resets every store when it unmounts.
 */
export class DataObserver extends Component<{ children?: ReactNode }, { update: number }> {
  state = { update: 0 };
  private cancels: Array<() => void> = [];
  private watched = 0;
  private frame: number | undefined;

  /** Watches every store, including those created since the last render (lazily loaded code). */
  private watchStores() {
    if (this.watched === dataStores.length) return;
    for (const cancel of this.cancels) cancel();
    this.cancels = dataStores.map((store) => Data.addObserver(store, this.onChange));
    this.watched = dataStores.length;
  }

  private onChange = () => {
    if (this.frame !== undefined) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = undefined;
      this.setState(({ update }) => ({ update: update + 1 }));
    });
  };

  componentDidMount() {
    this.watchStores();
  }

  componentDidUpdate() {
    this.watchStores();
  }

  componentWillUnmount() {
    for (const cancel of this.cancels) cancel();
    if (this.frame !== undefined) cancelAnimationFrame(this.frame);
    Data.reset();
  }

  render() {
    return <DataObserverContext.Provider value={{ update: this.state.update }}>{this.props.children}</DataObserverContext.Provider>;
  }
}

// ---------------------------------------------------------------------------
// createStore: the shared override store (the shared store module)

type StoreUpdate<S> = Partial<S> | ((state: S) => Partial<S>);

/** The next store state: objects merge (frozen copies), other values replace. */
function nextState<S>(state: S, update: StoreUpdate<S> | S): S {
  const value = typeof update === "function" ? (update as (state: S) => unknown)(state) : update;
  return (value !== null && typeof value === "object" ? Object.freeze({ ...state, ...value }) : value) as S;
}

/**
 * `const useStore = createStore({ count: 0 })`: every component calling
 * `const [store, setStore] = useStore()` shares one state; `setStore({ count: 1 })`
 * (or a function of the state) merges into it and re-renders them all. Under a
 * DataObserver (the original runtime's editor preview) the state lives in a Data store instead,
 * which resets with the preview.
 */
export function createStore<S>(initial: S): () => [S, (update: StoreUpdate<S>) => void] {
  const frozen = (initial !== null && typeof initial === "object" ? Object.freeze({ ...initial }) : initial) as S;
  const data = Data<{ state: S }>({ state: frozen });
  const setData = (update: StoreUpdate<S>) => {
    data.state = nextState(data.state, update);
  };

  let state = frozen;
  const listeners = new Set<(state: S) => void>();
  const setState = (update: StoreUpdate<S>) => {
    state = nextState(state, update);
    listeners.forEach((listener) => listener(state));
  };

  return function useStore() {
    const [local, setLocal] = useState(state);
    useEffect(() => {
      listeners.add(setLocal);
      // The store changed between this render and the subscription.
      setLocal(state);
      return () => void listeners.delete(setLocal);
    }, []);
    return useObserveData() ? [data.state, setData] : [local, setState];
  };
}

// ---------------------------------------------------------------------------
// createData: hook stores keyed by id (DataContext gives the default id)

const defaultDataId = Symbol("default");
export const DataContext = createContext<string | symbol>(defaultDataId);

type Actions<S> = Record<string, (state: S, data?: any) => S>;
type BoundActions<A> = { [K in keyof A]: (data?: any) => void };

interface HookStore<S> {
  get(): S;
  set(state: S): void;
  version: number;
  subscribers: Set<(version: number) => void>;
}

/**
 * `const useData = createData(initialState, actions?)`: `useData(id?)` returns
 * `[state, actions]` (or `[state, setState]` without actions), shared by every
 * component using the same id.
 */
export function createData<S, A extends Actions<S> | undefined = undefined>(defaultState: S, actions?: A) {
  const stores = new Map<string | symbol, HookStore<S>>();
  const storeFor = (id: string | symbol, initial: S): HookStore<S> => {
    let store = stores.get(id);
    if (!store) {
      let state = initial;
      const created: HookStore<S> = {
        get: () => state,
        set: (next) => {
          state = next;
          created.version++;
          created.subscribers.forEach((subscriber) => subscriber(created.version));
        },
        version: 0,
        subscribers: new Set(),
      };
      stores.set(id, (store = created));
    }
    return store;
  };
  const bind = (store: HookStore<S>) => {
    if (!actions) return store.set;
    const bound: Record<string, (data?: any) => void> = {};
    for (const [name, action] of Object.entries(actions)) bound[name] = (data) => store.set(action(store.get(), data));
    return bound;
  };

  return function useData(id?: string, initialState?: S): [S, A extends undefined ? (state: S) => void : BoundActions<A>] {
    const contextId = useContext(DataContext);
    const key = id || contextId;
    const store = useMemo(() => storeFor(key, initialState ?? defaultState), [key]);
    const [, rerender] = useState(store.version);
    const seen = useMemo(() => store.get(), [store]);
    useEffect(() => {
      store.subscribers.add(rerender);
      // Changed between render and subscription.
      if (seen !== store.get()) rerender(store.version);
      return () => void store.subscribers.delete(rerender);
    }, [store, seen]);
    return [store.get(), bind(store) as any];
  };
}

// ---------------------------------------------------------------------------
// The original runtime X overrides

/** Color objects on `background` / `color` become CSS strings (as the original runtime X did for overrides). */
function convertColorProps<P extends Record<string, any>>(props: P): P {
  if (!props.background && !props.color) return props;
  const converted: Record<string, any> = { ...props };
  for (const key of ["background", "color"]) {
    if (props[key] && Color.isColorObject(props[key])) converted[key] = Color.toRgbString(props[key]);
  }
  return converted as P;
}

/**
 * Applies a legacy override (props, or a function of the layer's props returning
 * props) to a component; the layer's own style becomes its `_initialStyle`.
 */
export function WithOverride<P extends Record<string, any>>(
  Base: ComponentType<any>,
  override: Record<string, unknown> | ((props: P) => Record<string, unknown>),
): ComponentType<P> {
  function ComponentWithOverride(props: P) {
    useContext(DataObserverContext); // re-render with Data stores, as the original runtime X did
    const overrideProps = typeof override === "function" ? override(convertColorProps(props)) : convertColorProps(override);
    const { style, ...rest } = props;
    return <Base {...rest} {...overrideProps} _initialStyle={style} />;
  }
  for (const key of Object.keys(Base)) {
    if (!(key in ComponentWithOverride)) (ComponentWithOverride as any)[key] = (Base as any)[key];
  }
  ComponentWithOverride.displayName = `WithOverride(${Base.displayName || Base.name})`;
  return ComponentWithOverride;
}
