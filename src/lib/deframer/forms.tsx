"use client";

// Native forms. FormContainer renders the <form> and runs the same
// submission state machine as a published site (the generated code
// switches variants on it through `formVariants`), but sends the submission to
// the project's own route handler instead of the original runtime's form service: `action` is
// that route (`/api/forms/contact` → src/app/api/forms/contact/route.ts, which
// validates, filters spam and delivers it; src/lib/forms.ts).
//
// The request is JSON: `{ fields, honeypot, page }`. `fields` holds every named
// field as text (a repeated name, such as a checkbox group, as a list; files are
// left out, as the original runtime does), plus the visit's UTM parameters. The route answers
// `{ ok: true, redirect? }` or an error status; `redirect` (from src/site/forms.ts)
// applies when the form has no `redirectUrl` of its own.
// A static site has no route of its own: its forms post to a form service (another origin, the URL
// src/site/forms.ts gives), which gets the fields themselves as the JSON object, and nothing when a
// honeypot is filled. One whose URL the build left unset (`missing:<variable>`) is never sent. One
// set to Netlify Forms (`netlify:<name>`) is in each prerendered page as Netlify detects forms (its
// name, `data-netlify`, a `form-name` field), and posts its fields URL-encoded to the site itself.
//
// The input components reproduce the original runtime's markup and stylesheet; their look is
// driven by the --df-input-* variables set by the generated components.

import {
  createRef,
  forwardRef,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { motion } from "motion/react";
import { LocaleInfoContext, PathVariablesContext, RouterContext, type RouterApi } from "./contexts";
import { withCSS } from "./styles";
import { afterPaint, classNames } from "./interaction-utils";
import { routes, siteLocales } from "./route-core";
import { resolveLink } from "./route-link";
import { findRouteForPath, isInternalHref, normalizeHref, type Locale, type PathVariables } from "./route-paths";
import { booleanInputCSS, selectCSS, textInputCSS } from "./forms-css";

// ---------------------------------------------------------------------------
// State machine: incomplete ⇄ complete → pending → success | error

export type FormState = { state: "incomplete" | "complete" | "pending" | "success" | "error" };
type FormAction = "incomplete" | "complete" | "submit" | "success" | "error";

// Stable objects: generated code receives them as `formState` and switches on `.state`.
const STATES = {
  incomplete: { state: "incomplete" },
  complete: { state: "complete" },
  pending: { state: "pending" },
  success: { state: "success" },
  error: { state: "error" },
} as const satisfies Record<string, FormState>;

function formReducer(current: FormState, action: FormAction): FormState {
  // An error stays visible while the visitor edits fields; only a new submit clears it.
  if ((action === "complete" || action === "incomplete") && current.state === "error") return current;
  return action === "submit" ? STATES.pending : STATES[action];
}

const canSubmit = ({ state }: FormState) => state === "incomplete" || state === "complete";

/** The original runtime's completeness rule: any required input/textarea/select whose value is "". */
function hasEmptyRequiredField(element: Element): boolean {
  for (const child of element.children) {
    if (child instanceof HTMLInputElement || child instanceof HTMLTextAreaElement || child instanceof HTMLSelectElement) {
      if (child.required && child.value === "") return true;
    } else if (hasEmptyRequiredField(child)) return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Honeypot: hidden decoy inputs (the same ones a published form renders)
// that people never see but form-filling bots tend to fill. Their content goes
// to the route as `honeypot`; a filled one marks the submission as spam.

const HONEYPOT_PREFIX = "__honeypot";
const HONEYPOT_NAMES = ["website", "company", "message", "subject", "title", "description", "feedback", "notes", "details", "remarks", "comments"];

interface Honeypot {
  name: string;
  ref: RefObject<HTMLInputElement | null>;
}

function HoneypotInput({ honeypot }: { honeypot: Honeypot }) {
  return (
    <input
      ref={honeypot.ref}
      type="text"
      name={honeypot.name}
      suppressHydrationWarning
      tabIndex={-1}
      autoComplete="one-time-code"
      aria-hidden="true"
      style={{ position: "absolute", transform: "scale(0)" }}
      defaultValue=""
      data-1p-ignore
      data-lpignore="true"
      data-form-type="other"
      data-bwignore
    />
  );
}

function useHoneypots() {
  const honeypots = useMemo<Honeypot[]>(() => HONEYPOT_NAMES.map((name) => ({ name, ref: createRef<HTMLInputElement>() })), []);

  /** Rename the decoys while the form's data is read, so they can't collide with real fields of the same name. */
  const readFormData = useCallback(
    (form: HTMLFormElement): { data: FormData; honeypot: string } => {
      const inputs = honeypots.map(({ ref }) => ref.current).filter((input) => input !== null);
      for (const input of inputs) input.name = `${HONEYPOT_PREFIX}_${input.name}`;
      const data = new FormData(form);
      const honeypot = inputs.map((input) => input.value).join("");
      for (const input of inputs) {
        data.delete(input.name);
        input.name = input.name.slice(HONEYPOT_PREFIX.length + 1);
      }
      return { data, honeypot };
    },
    [honeypots],
  );

  return { honeypots, readFormData };
}

// ---------------------------------------------------------------------------
// Submission

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];
const UTM_STORAGE_KEY = "form-utm-tags";

/** Keeps the UTM parameters of the URL a visitor arrived with for this visit (sessionStorage), as the original runtime does for its forms. */
function rememberUTMTags(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    const tags = Object.fromEntries(UTM_KEYS.flatMap((key) => (params.get(key) ? [[key, params.get(key)!]] : [])));
    if (Object.keys(tags).length) sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(tags));
  } catch {
    // Storage can be unavailable (privacy modes); submissions then go without UTM tags.
  }
}

function storedUTMTags(): Record<string, string> {
  try {
    const tags = JSON.parse(sessionStorage.getItem(UTM_STORAGE_KEY) ?? "{}");
    return Object.fromEntries(UTM_KEYS.filter((key) => typeof tags?.[key] === "string").map((key) => [key, tags[key]]));
  } catch {
    return {};
  }
}

export type SubmittedFields = Record<string, string | string[]>;

/** The form's fields as text; a name used more than once (a checkbox group) gives a list. Files are left out, as the original runtime does. */
function fieldsOf(data: FormData): SubmittedFields {
  const fields = new Map<string, string | string[]>();
  for (const [name, value] of data) {
    if (typeof value !== "string") continue;
    const current = fields.get(name);
    fields.set(name, current === undefined ? value : Array.isArray(current) ? [...current, value] : [current, value]);
  }
  return { ...storedUTMTags(), ...Object.fromEntries(fields) };
}

/** The original runtime's own form endpoint: the converter points every form at the project's route instead, so this is never sent to. */
const HOSTED_FORM_SERVICE = /^https:\/\/api\.framer\.com\/forms\//;

/** A form service URL the build left unset (a static site's, src/site/forms.ts): the variable that sets it. */
const UNSET_ENDPOINT = /^missing:(\w+)$/;

/** A static site's form received by Netlify Forms (src/site/forms.ts): its name there. */
const NETLIFY_FORM = /^netlify:(.+)$/;

async function sendSubmission(action: string, fields: SubmittedFields, honeypot: string): Promise<{ redirect?: string }> {
  if (HOSTED_FORM_SERVICE.test(action)) throw new Error(`Form not sent: ${action} is the original host's form service; point the form at a route of this project.`);
  const unset = UNSET_ENDPOINT.exec(action);
  if (unset) throw new Error(`Form not sent: it has no endpoint. Set ${unset[1]} to the URL of the form service receiving it, then build the site again (README: Forms).`);
  const netlify = NETLIFY_FORM.exec(action);
  if (netlify) {
    if (honeypot) return {};
    // Netlify takes URL-encoded fields at any path of the site, the form's name among them (no JSON).
    const body = new URLSearchParams({ "form-name": netlify[1]! });
    for (const [name, value] of Object.entries(fields)) if (name !== "form-name") for (const item of [value].flat()) body.append(name, item);
    const response = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
    if (!response.ok) throw new Error(`Failed to submit form (${response.status})`);
    return {};
  }
  const service = new URL(action, window.location.href).origin !== window.location.origin;
  // Spam, as the project's route treats it: answered as sent.
  if (service && honeypot) return {};
  const response = await fetch(action, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(service ? fields : { fields, honeypot, page: window.location.pathname }),
  });
  const body = await response.json().catch(() => undefined);
  if (!response.ok || body?.ok === false) throw new Error(`Failed to submit form (${response.status})${typeof body?.error === "string" ? ` - ${body.error}` : ""}`);
  return { redirect: typeof body?.redirect === "string" ? body.redirect : undefined };
}

// ---------------------------------------------------------------------------
// Redirect after success

interface RedirectScope {
  router: RouterApi | undefined;
  pathVariables: PathVariables | undefined;
  locale: Locale | null | undefined;
}

/** Full navigation in the current tab (the original runtime clicks a temporary target=_self link). */
function openInCurrentTab(href: string, form: HTMLFormElement): void {
  const anchor = document.createElement("a");
  anchor.href = normalizeHref(href);
  anchor.target = "_self";
  anchor.style.display = "none";
  form.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

/**
 * The original runtime's redirect: a page of the site opens client-side (a path names the page in the
 * active locale, as links in generated code do; `{ webPageId }` links resolve first),
 * anything else is a full navigation.
 */
function redirectAfterSubmit(link: unknown, { router, pathVariables, locale }: RedirectScope, form: HTMLFormElement): void {
  const href = typeof link === "string" ? link : router ? resolveLink(link, router, pathVariables, locale) : undefined;
  if (!href) return;
  if (!router || !isInternalHref(href) || href.startsWith(".")) return openInCurrentTab(href, form);
  const hashAt = href.indexOf("#");
  const path = hashAt < 0 ? href : href.slice(0, hashAt);
  const hash = hashAt < 0 ? undefined : href.slice(hashAt + 1);
  const queryAt = path.indexOf("?");
  const match = findRouteForPath(routes, (queryAt < 0 ? path : path.slice(0, queryAt)) || "/", siteLocales);
  const sameLocale = !match?.localePrefixed || match.locale?.code === locale?.code;
  if (!match || !sameLocale) return openInCurrentTab(href, form);
  router.navigate(match.routeId, hash || undefined, { ...pathVariables, ...match.pathVariables } as Record<string, string>, undefined, { search: queryAt < 0 ? undefined : path.slice(queryAt) });
}

// ---------------------------------------------------------------------------
// FormContainer

export const FormContainer = forwardRef<HTMLFormElement, any>(function FormContainer(
  { action, children, redirectUrl, onSuccess, onError, onLoading, submitTrackingId, nodeId, ...props },
  ref,
) {
  const [state, dispatch] = useReducer(formReducer, STATES.incomplete);
  const router = useContext(RouterContext);
  const pathVariables = useContext(PathVariablesContext);
  const { activeLocale } = useContext(LocaleInfoContext);
  const { honeypots, readFormData } = useHoneypots();
  const callbacks = useRef({ onSuccess, onError, onLoading });
  callbacks.current = { onSuccess, onError, onLoading };
  const submitting = useRef(false);

  useEffect(rememberUTMTags, []);

  const submit = async (event: FormEvent<HTMLFormElement> | KeyboardEvent<HTMLFormElement>) => {
    event.preventDefault();
    // A form left without a destination in the original runtime does nothing, as on the published site.
    if (!action || submitting.current) return;
    const form = event.currentTarget;
    submitting.current = true;
    const { data, honeypot } = readFormData(form);
    await afterPaint();
    startTransition(() => dispatch("submit"));
    try {
      callbacks.current.onLoading?.();
      const result = await sendSubmission(action, fieldsOf(data), honeypot);
      startTransition(() => dispatch("success"));
      callbacks.current.onSuccess?.();
      const redirect = redirectUrl ?? result.redirect;
      if (redirect) redirectAfterSubmit(redirect, { router, pathVariables, locale: activeLocale as Locale | null }, form);
    } catch (error) {
      startTransition(() => dispatch("error"));
      callbacks.current.onError?.();
      console.error(error);
    }
    submitting.current = false;
  };

  // Enter submits from any field except a textarea, as long as native validation passes.
  const onKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.target instanceof HTMLTextAreaElement) return;
    if (event.key === "Enter" && event.currentTarget.checkValidity()) void submit(event);
  };

  const onChange = async (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    await afterPaint();
    startTransition(() => dispatch(hasEmptyRequiredField(form) ? "incomplete" : "complete"));
  };

  // Netlify Forms finds the form by these in the page's HTML.
  const netlify = typeof action === "string" ? NETLIFY_FORM.exec(action)?.[1] : undefined;
  return (
    <motion.form
      {...props}
      {...(netlify ? { name: netlify, "data-netlify": "true" } : {})}
      ref={ref}
      onSubmit={canSubmit(state) ? submit : (event: FormEvent) => event.preventDefault()}
      onKeyDown={onKeyDown}
      onChange={onChange}
    >
      {netlify && <input type="hidden" name="form-name" value={netlify} />}
      {typeof children === "function" ? children(state) : children}
      {honeypots.map((honeypot) => (
        <HoneypotInput key={`hp_${honeypot.name}`} honeypot={honeypot} />
      ))}
    </motion.form>
  );
});

// ---------------------------------------------------------------------------
// Validation hooks shared by the inputs

const VALIDITY_ERRORS = ["valueMissing", "typeMismatch", "patternMismatch", "tooLong", "tooShort", "rangeUnderflow", "rangeOverflow", "stepMismatch", "badInput"] as const;
const hasValidityError = (validity: ValidityState) => VALIDITY_ERRORS.some((key) => validity[key]);

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

/**
 * When the generated component handles invalid state itself (`onInvalid`, e.g.
 * to switch to an "Invalid" variant), the browser bubble is replaced by a blank
 * custom error until the value becomes valid again (`onValid`).
 */
function useFieldValidity(onValid?: () => void, onInvalid?: (e: any) => void, onChange?: (e: any) => void, onBlur?: (e: any) => void, onFocus?: (e: any) => void) {
  const valid = useRef<boolean | null>(null);
  const handleInvalid = useCallback(
    (event: FormEvent<Field>) => {
      if (!onInvalid || valid.current === false) return;
      valid.current = false;
      event.currentTarget.setCustomValidity(" ");
      event.currentTarget.reportValidity();
      onInvalid(event);
    },
    [onInvalid],
  );
  const handleChange = useCallback(
    (event: ChangeEvent<Field>) => {
      onChange?.(event);
      if (!onInvalid && !onValid) return;
      if (valid.current === false && !hasValidityError(event.target.validity)) {
        event.currentTarget.setCustomValidity("");
        event.target.reportValidity();
        valid.current = true;
        onValid?.();
      }
    },
    [onChange, onInvalid, onValid],
  );
  const handleBlur = useCallback(
    (event: FocusEvent<Field>) => {
      if (!onInvalid) return onBlur?.(event);
      if (valid.current === false) return;
      if (hasValidityError(event.currentTarget.validity)) return handleInvalid(event);
      onBlur?.(event);
    },
    [handleInvalid, onBlur, onInvalid],
  );
  return useMemo(() => ({ onInvalid: handleInvalid, onChange: handleChange, onBlur: handleBlur, onFocus }), [handleInvalid, handleChange, handleBlur, onFocus]);
}

const INPUT = "df-form-input";
const INPUT_WRAPPER = "df-form-input-wrapper";
const EMPTY_VALUE = "df-form-input-empty";

// ---------------------------------------------------------------------------
// FormPlainTextInput

/** Tells password managers to leave a field alone when the author disabled autofill. */
const noAutofillProps = { "data-1p-ignore": true, "data-lpignore": true, "data-form-type": "other", autoComplete: "off" };

const ClearIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
    <path d="m1.5 6.5 5-5M6.5 6.5l-5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** Date inputs only accept YYYY-MM-DD; CMS dates arrive as ISO timestamps. */
const normalizeValue = (value: any, type?: string) => (value && type === "date" && String(value).includes("T") ? String(value).split("T")[0] : value);

const PlainTextInput = forwardRef<HTMLDivElement, any>(function FormPlainTextInput(props, ref) {
  const {
    autoFocus, className, inputName, max, min, placeholder, required, step, style, type, maxLength,
    value, defaultValue, autofillEnabled, onChange, onBlur, onInvalid, onFocus, onValid, onClear, ...rest
  } = props;

  // Controlled internally (for the empty-class and clear button) but resettable from props.
  const external = value ?? defaultValue;
  const [text, setText] = useState(() => normalizeValue(external, type) ?? "");
  const [lastExternal, setLastExternal] = useState(external);
  if (external !== lastExternal) {
    setLastExternal(external);
    setText(normalizeValue(external, type) ?? "");
  }

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setText(event.target.value);
      if (onChange) startTransition(() => onChange(event));
    },
    [onChange],
  );
  const clear = useCallback(() => {
    setText("");
    if (onClear) startTransition(() => onClear());
  }, [onClear]);
  const handlers = useFieldValidity(onValid, onInvalid, handleChange, onBlur, onFocus);

  if (type === "hidden") return <motion.input type="hidden" name={inputName} defaultValue={defaultValue} />;

  const autofill = autofillEnabled === false ? noAutofillProps : undefined;
  const hasValue = !!text;
  return (
    <motion.div
      ref={ref}
      style={style}
      className={classNames("df-form-text-input", INPUT_WRAPPER, className, type === "text" && "df-form-text-input-type", onClear && "df-form-text-input-has-clear-button")}
      {...rest}
    >
      {type === "textarea" ? (
        <motion.textarea {...autofill} {...handlers} required={required} autoFocus={autoFocus} name={inputName} placeholder={placeholder} className={INPUT} value={text} maxLength={maxLength} />
      ) : (
        <motion.input
          {...autofill}
          {...handlers}
          type={type}
          required={required}
          autoFocus={autoFocus}
          name={inputName}
          placeholder={placeholder}
          className={classNames(INPUT, !hasValue && EMPTY_VALUE)}
          value={text}
          min={min}
          max={max}
          step={step}
          maxLength={maxLength}
        />
      )}
      {onClear && hasValue && (
        <button type="button" className="df-form-text-input-clear" onClick={clear} aria-label="Clear">
          <ClearIcon />
        </button>
      )}
    </motion.div>
  );
});

export const FormPlainTextInput = withCSS(PlainTextInput, textInputCSS as string[], "df-lib-form-plain-text-input");

// ---------------------------------------------------------------------------
// FormBooleanInput (checkbox / radio)

const BooleanInput = forwardRef<HTMLInputElement, any>(function FormBooleanInput(props, ref) {
  const { inputName, type = "checkbox", defaultChecked, onValid, ...rest } = props;
  const handlers = useFieldValidity(onValid, props.onInvalid, props.onChange, props.onBlur, props.onFocus);
  return (
    <motion.input
      {...rest}
      defaultChecked={defaultChecked}
      {...handlers}
      ref={ref}
      type={type}
      name={inputName}
      className={classNames("df-form-boolean-input", props.className)}
    />
  );
});

export const FormBooleanInput = withCSS(BooleanInput, booleanInputCSS as string[], "df-lib-form-boolean-input");

// ---------------------------------------------------------------------------
// FormSelect

interface SelectOption { type: "option" | "divider"; title?: string; value?: string; disabled?: boolean }

const Select = forwardRef<HTMLDivElement, any>(function FormSelect(props, ref) {
  const { autoFocus, className, inputName, required, hidden, defaultValue, value, selectOptions, style, onValid, onChange, onBlur, onInvalid, onFocus, ...rest } = props;
  const handlers = useFieldValidity(onValid, onInvalid, onChange, onBlur, onFocus);
  if (hidden) return <motion.input type="hidden" name={inputName} defaultValue={defaultValue} />;
  return (
    <motion.div ref={ref} style={style} className={classNames(INPUT_WRAPPER, "df-form-select-wrapper", className)} {...rest}>
      <motion.select name={inputName} autoFocus={autoFocus} required={required} className={INPUT} defaultValue={defaultValue} value={value} {...handlers}>
        {(selectOptions as SelectOption[] | undefined)?.map((option, index) =>
          option.type === "divider" ? (
            <hr key={index} />
          ) : (
            <option key={index} value={option.value ?? option.title} disabled={option.disabled}>
              {option.title ?? option.value}
            </option>
          ),
        )}
      </motion.select>
    </motion.div>
  );
});

export const FormSelect = withCSS(Select, selectCSS as string[], "df-lib-form-select");
