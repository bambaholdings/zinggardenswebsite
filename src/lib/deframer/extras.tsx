"use client";

// The long tail of runtime APIs that published sites use but that no
// bigger area owns: triggers, page-scope links, CMS select bindings, relative
// dates, the legacy Stack / Navigator / Device APIs and the Fetch binding.

import { createContext, memo, startTransition, useCallback, useContext, useEffect, useMemo, useRef, useState, type ChangeEvent, type ComponentType, type ReactNode } from "react";
import { useQueryData } from "./cms";
import { useLocaleCode, useLocaleInfo, useStringArrayQueryParam } from "./route";
import type { RouterApi } from "./contexts";
import { routePath } from "./route-paths";

export { createTrigger, TriggerSubscription, useTriggers } from "./extras/triggers";
export { Stack } from "./extras/stack";
export { Fetcher } from "./extras/fetcher";

// ---------------------------------------------------------------------------
// resolvePageScope

/**
 * Absolute path of a page, used as a "page scope" prop (e.g. a search
 * component limited to /blog). Path variables stay as `:placeholders`.
 */
export function resolvePageScope(pageLink: { webPageId: string }, router: RouterApi | undefined, localeId?: string): string | undefined {
  if (!router?.getRoute || !router.currentRouteId) return undefined;
  return routePath(router.getRoute(pageLink.webPageId), undefined, localeId);
}

// ---------------------------------------------------------------------------
// useNavigation (legacy prototyping Navigator)

const warned = new Set<string>();
function warnOnce(message: string) {
  if (warned.has(message)) return;
  warned.add(message);
  console.warn(message);
}

const navigatorWarning = (..._args: unknown[]) => warnOnce("The Navigator API is not available on a published site.");

/** Published sites have no prototyping navigator: every method only warns, exactly like the original runtime. */
const navigatorMock = {
  goBack: navigatorWarning,
  instant: navigatorWarning,
  fade: navigatorWarning,
  push: navigatorWarning,
  modal: navigatorWarning,
  overlay: navigatorWarning,
  flip: navigatorWarning,
  customTransition: navigatorWarning,
  magicMotion: navigatorWarning,
};

const NavigationContext = createContext<typeof navigatorMock>(navigatorMock);

export function useNavigation() {
  return useContext(NavigationContext);
}

// ---------------------------------------------------------------------------
// useFormSelectVariableBinding — a <select> bound to a page variable
// (boolean / enum / collection reference), with an optional "All" option.

const ALL_VALUE = "__all__";
const TRUE_VALUE = "__true__";
const FALSE_VALUE = "__false__";

type SelectOption = { type: "option"; value: string; title: string; disabled?: boolean } | { type: "divider" };
type SelectBinding = [string, SelectOption[] | undefined, (event: ChangeEvent<HTMLSelectElement>) => void];

interface BindingOptions {
  variableType: "boolean" | "enum" | "collectionreference";
  allItemsLabel?: string;
  isOptional?: boolean;
  setValue: (value: any) => void;
  value: unknown;
  booleanTrueLabel?: string;
  booleanFalseLabel?: string;
  options?: string[];
  getOptionTitle?: (id: string, locale?: unknown) => string | undefined;
  collectionData?: unknown;
  slugId?: string;
  titleId?: string;
}

function withAllOption(options: SelectOption[] | undefined, isOptional: boolean | undefined, label: string | undefined, divider = true): SelectOption[] | undefined {
  if (isOptional !== true || !label) return options;
  const all: SelectOption = { type: "option", value: ALL_VALUE, title: label };
  if (!options?.length) return [all];
  return divider ? [all, { type: "divider" }, ...options] : [all, ...options];
}

/** onChange that maps the selected option value back to the variable value. */
function useSelectChange(setValue: (value: any) => void, toValue: (selected: string) => unknown) {
  const latest = useRef(toValue);
  latest.current = toValue;
  return useCallback(
    (event: ChangeEvent<HTMLSelectElement>) => {
      if (!(event.target instanceof HTMLSelectElement)) return;
      const selected = event.target.value;
      startTransition(() => setValue(latest.current(selected)));
    },
    [setValue],
  );
}

function useBooleanBinding({ allItemsLabel, booleanTrueLabel = "", booleanFalseLabel = "", isOptional, setValue, value }: BindingOptions): SelectBinding {
  const selectValue = value === true ? TRUE_VALUE : value === false ? FALSE_VALUE : isOptional ? ALL_VALUE : TRUE_VALUE;
  const options = useMemo(
    () =>
      withAllOption(
        [
          { type: "option", value: TRUE_VALUE, title: booleanTrueLabel, disabled: false },
          { type: "option", value: FALSE_VALUE, title: booleanFalseLabel, disabled: false },
        ],
        isOptional,
        allItemsLabel,
        false,
      ),
    [allItemsLabel, booleanTrueLabel, booleanFalseLabel, isOptional],
  );
  const onChange = useSelectChange(setValue, (selected) => (selected === TRUE_VALUE ? true : selected === FALSE_VALUE ? false : undefined));
  return [selectValue, options, onChange];
}

function useStringBinding(options: SelectOption[] | undefined, { allItemsLabel, isOptional, setValue, value }: BindingOptions): SelectBinding {
  const selectValue = typeof value === "string" ? value : ALL_VALUE;
  const withAll = useMemo(() => withAllOption(options, isOptional, allItemsLabel), [options, isOptional, allItemsLabel]);
  const onChange = useSelectChange(setValue, (selected) => (selected === ALL_VALUE ? undefined : selected));
  return [selectValue, withAll, onChange];
}

function useEnumBinding(binding: BindingOptions): SelectBinding {
  const { activeLocale } = useLocaleInfo();
  const { options: ids, getOptionTitle } = binding;
  const options = useMemo<SelectOption[] | undefined>(
    () => ids?.map((id) => ({ type: "option", value: id, title: getOptionTitle?.(id, activeLocale) ?? "" })),
    [ids, getOptionTitle, activeLocale],
  );
  return useStringBinding(options, binding);
}

function useCollectionBinding(binding: BindingOptions): SelectBinding {
  const { collectionData, slugId = "", titleId } = binding;
  const query = useMemo(
    () => ({
      from: { type: "Collection", data: collectionData },
      select: [{ type: "Identifier", name: "id" }, { type: "Identifier", name: slugId }, ...(titleId ? [{ type: "Identifier", name: titleId }] : [])],
    }),
    [collectionData, slugId, titleId],
  );
  const records = useQueryData(query as any);
  const options = useMemo<SelectOption[] | undefined>(() => {
    if (!Array.isArray(records) || records.length === 0) return undefined;
    return records.flatMap((record: any): SelectOption[] => {
      if (typeof record?.id !== "string") return [];
      const title = (titleId && typeof record[titleId] === "string" && record[titleId]) || (typeof record[slugId] === "string" ? record[slugId] : "");
      return title ? [{ type: "option", value: record.id, title }] : [];
    });
  }, [records, slugId, titleId]);
  return useStringBinding(options, { ...binding, value: typeof binding.value === "boolean" ? undefined : binding.value });
}

const bindingHooks = { boolean: useBooleanBinding, enum: useEnumBinding, collectionreference: useCollectionBinding };

/** [selected option value, options (with "All" when optional), onChange] for a variable-bound <select>. */
export function useFormSelectVariableBinding(options: BindingOptions): SelectBinding {
  // The variable type never changes for a given select, so the hook choice is stable.
  const useBinding = bindingHooks[useRef(options.variableType).current] ?? useEnumBinding;
  return useBinding(options);
}

// ---------------------------------------------------------------------------
// useMultiCollectionReferenceQueryParam

/**
 * A multi-reference CMS filter in the URL (`?tags=a&tags=b`). Without the CMS
 * area exposing slug ⇄ id lookups this can only round-trip the initial value:
 * slugs in the URL are not resolved, and setting ids only clears the param.
 */
export function useMultiCollectionReferenceQueryParam({
  initialValue,
  parameterName,
  optional,
}: {
  collectionId: string;
  initialValue?: string[];
  parameterName: string;
  optional?: boolean;
}): [string[] | undefined, (ids: string[] | undefined) => Promise<void>] {
  const initial = useRef(optional ? undefined : Array.isArray(initialValue) ? initialValue : []).current;
  const [, setSlugs] = useStringArrayQueryParam({ parameterName });
  const setIds = useCallback(
    async (next: string[] | undefined) => {
      if (next === undefined || next.length === 0) return setSlugs([]);
      warnOnce("[deframer] useMultiCollectionReferenceQueryParam cannot map ids to slugs yet.");
    },
    [setSlugs],
  );
  return [initial, setIds];
}

// ---------------------------------------------------------------------------
// RelativeDate — "3 days ago" in the visitor's clock

type RelativeUnit = "second" | "minute" | "hour" | "day" | "week" | "month" | "quarter" | "year";
const DAY = 864e5;
const WEEK = 7 * DAY;

const utcStartOfDay = (date: Date) => Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
/** Weeks start on Monday. */
const utcStartOfWeek = (date: Date) => utcStartOfDay(date) - ((date.getUTCDay() + 6) % 7) * DAY;
const monthIndex = (date: Date) => date.getUTCFullYear() * 12 + date.getUTCMonth();

function calendarDifference(target: Date, reference: Date, unit: RelativeUnit): number {
  const delta = target.getTime() - reference.getTime();
  switch (unit) {
    case "second": return Math.trunc(delta / 1000);
    case "minute": return Math.trunc(delta / 6e4);
    case "hour": return Math.trunc(delta / 36e5);
    case "day": return Math.round((utcStartOfDay(target) - utcStartOfDay(reference)) / DAY);
    case "week": return Math.round((utcStartOfWeek(target) - utcStartOfWeek(reference)) / WEEK);
    case "month": return monthIndex(target) - monthIndex(reference);
    case "quarter": return (target.getUTCFullYear() - reference.getUTCFullYear()) * 4 + Math.trunc(target.getUTCMonth() / 3) - Math.trunc(reference.getUTCMonth() / 3);
    case "year": return target.getUTCFullYear() - reference.getUTCFullYear();
  }
}

/** "auto" picks the largest unit that keeps the number small: ≤7 days, ≤4 weeks, ≤12 months, else years. */
function relativeUnit(target: Date, reference: Date, format: RelativeUnit | "auto"): RelativeUnit {
  if (format !== "auto") return format;
  if (Math.abs(calendarDifference(target, reference, "day")) <= 7) return "day";
  if (Math.abs(calendarDifference(target, reference, "week")) <= 4) return "week";
  if (Math.abs(calendarDifference(target, reference, "month")) <= 12) return "month";
  return "year";
}

const relativeFormats = new Map<string, Intl.RelativeTimeFormat>();

function formatRelativeDate(target: Date, reference: Date, format: RelativeUnit | "auto", style: Intl.RelativeTimeFormatStyle, numeric: Intl.RelativeTimeFormatNumeric, capitalize: boolean, locale: string) {
  const unit = relativeUnit(target, reference, format);
  const key = JSON.stringify([locale, numeric, style]);
  let formatter = relativeFormats.get(key);
  if (!formatter) relativeFormats.set(key, (formatter = new Intl.RelativeTimeFormat(locale, { numeric, style })));
  const text = formatter.format(calendarDifference(target, reference, unit), unit);
  return capitalize ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

/** The visitor's local wall-clock time, expressed as a UTC date (dates are compared in UTC). */
function localNowAsUTC() {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds()));
}

/**
 * <time> showing a date relative to now. The server render (and hydration)
 * shows the absolute date; the relative text replaces it after mount and
 * refreshes every minute (every second for the "second" format).
 */
export const RelativeDate = memo(function RelativeDate({
  date,
  dateFormat = "auto",
  dateStyle = "long",
  dateNumeric = "auto",
  dateCapitalize = false,
  locale: localeProp,
  ...props
}: {
  date: string | number | Date;
  dateFormat?: RelativeUnit | "auto";
  dateStyle?: Intl.RelativeTimeFormatStyle;
  dateNumeric?: Intl.RelativeTimeFormatNumeric;
  dateCapitalize?: boolean;
  locale?: string;
  [prop: string]: any;
}) {
  const fallbackLocale = useLocaleCode();
  const locale = localeProp || fallbackLocale;
  const target = new Date(date);
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    setNow(localNowAsUTC());
    const interval = window.setInterval(() => startTransition(() => setNow(localNowAsUTC())), dateFormat === "second" ? 1000 : 60_000);
    return () => window.clearInterval(interval);
  }, [dateFormat]);
  if (Number.isNaN(target.getTime())) return null;
  const absolute = target.toLocaleString(locale, {
    timeZone: "UTC",
    dateStyle: "long",
    timeStyle: dateFormat === "second" ? "medium" : dateFormat === "minute" || dateFormat === "hour" ? "short" : undefined,
  });
  return (
    <time suppressHydrationWarning dateTime={target.toISOString()} title={absolute} {...props}>
      {now ? formatRelativeDate(target, now, dateFormat, dateStyle, dateNumeric, dateCapitalize, locale) : absolute}
    </time>
  );
});

// ---------------------------------------------------------------------------
// useInitialRouteComponent

/** The home page component of a routes table, waiting for `preload()` when it is lazy. */
export function useInitialRouteComponent(routes: Record<string, { page?: any }>, homeNodeId: string): ComponentType<any> | null {
  const Initial = routes[homeNodeId]?.page;
  const isLazy = typeof Initial?.preload === "function";
  const [Component, setComponent] = useState<ComponentType<any> | null>(() => (Initial && !isLazy ? Initial : null));
  useEffect(() => {
    if (!isLazy) return;
    let active = true;
    void Promise.resolve(Initial.preload()).then(() => active && setComponent(() => Initial));
    return () => {
      active = false;
    };
    // The original runtime resolves the initial route once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return Component;
}

// ---------------------------------------------------------------------------
// DeviceCodeComponent

/**
 * The original runtime's device-mockup code component. The device artwork catalogue is not
 * part of the kit, so this renders the screen content without a device frame
 * (the original runtime's own "no device" output).
 */
export function DeviceCodeComponent({ children }: { children?: ReactNode; [prop: string]: any }) {
  return (
    <div data-component-type="DeviceComponent" className="no-device" style={{ width: "100%", height: "100%" }}>
      {children}
    </div>
  );
}
