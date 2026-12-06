import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Check, ChevronDown, Globe } from "lucide-react";

/*
 * Header language switcher (same approach as GTranslate on crowntours.com): Google Translate
 * machine-translates the page in the browser. The site itself stays English for search engines;
 * Google's script only loads once a visitor picks another language. The choice is kept in
 * Google's `googtrans` cookie, so it follows the visitor from page to page.
 */

type Language = { code: string; label: string; flag: ReactNode };

const flagClass =
  "h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10";

const tricolor = (colors: [string, string, string], vertical: boolean) => (
  <svg
    viewBox="0 0 3 3"
    preserveAspectRatio="none"
    className={flagClass}
    aria-hidden
  >
    {colors.map((fill, i) =>
      vertical ? (
        <rect key={i} x={i} width="1" height="3" fill={fill} />
      ) : (
        <rect key={i} y={i} width="3" height="1" fill={fill} />
      ),
    )}
  </svg>
);

const LANGUAGES: Language[] = [
  {
    code: "en",
    label: "English",
    flag: (
      <svg
        viewBox="0 0 60 30"
        preserveAspectRatio="none"
        className={flagClass}
        aria-hidden
      >
        <clipPath id="gtg-uk">
          <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
        </clipPath>
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path
          d="M0,0 L60,30 M60,0 L0,30"
          clipPath="url(#gtg-uk)"
          stroke="#C8102E"
          strokeWidth="4"
        />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </svg>
    ),
  },
  {
    code: "fr",
    label: "Français",
    flag: tricolor(["#002654", "#fff", "#CE1126"], true),
  },
  {
    code: "de",
    label: "Deutsch",
    flag: tricolor(["#000", "#DD0000", "#FFCE00"], false),
  },
  {
    code: "it",
    label: "Italiano",
    flag: tricolor(["#009246", "#fff", "#CE2B37"], true),
  },
  {
    code: "es",
    label: "Español",
    flag: (
      <svg
        viewBox="0 0 4 4"
        preserveAspectRatio="none"
        className={flagClass}
        aria-hidden
      >
        <rect width="4" height="4" fill="#AA151B" />
        <rect y="1" width="4" height="2" fill="#F1BF00" />
      </svg>
    ),
  },
];

const SOURCE = "en";
const WIDGET_ID = "google_translate_element";
const SCRIPT_ID = "google-translate-script";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (
          options: Record<string, unknown>,
          elementId: string,
        ) => unknown;
      };
    };
  }
}

/** Language currently chosen in Google's `googtrans` cookie ("/en/fr" → "fr"). */
function readLanguage(): string {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
  const code = match ? decodeURIComponent(match[1]).split("/").pop() : "";
  return LANGUAGES.some((l) => l.code === code) ? (code as string) : SOURCE;
}

/** Sets (or, with null, clears) the cookie on this host and its parent domain, as Google does. */
function writeLanguageCookie(code: string | null) {
  const value = code ? `/${SOURCE}/${code}` : "";
  const expires = code ? "" : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  const host = window.location.hostname;
  const domains = [""];
  if (host.includes("."))
    domains.push(`; domain=.${host.split(".").slice(-2).join(".")}`);
  for (const domain of domains) {
    document.cookie = `googtrans=${value}; path=/${domain}${expires}`;
  }
}

/**
 * Google Translate swaps text nodes for its own <font> tags, which makes React throw
 * ("removeChild … not a child") when it later updates those nodes. Tolerate that case.
 */
function patchDomForTranslation() {
  const proto = Node.prototype as Node & { __gtgPatched?: boolean };
  if (proto.__gtgPatched) return;
  proto.__gtgPatched = true;
  const removeChild = proto.removeChild;
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child) as T;
  };
  const insertBefore = proto.insertBefore;
  proto.insertBefore = function <T extends Node>(
    this: Node,
    node: T,
    ref: Node | null,
  ): T {
    if (ref && ref.parentNode !== this) return node;
    return insertBefore.call(this, node, ref) as T;
  };
}

/** Loads Google Translate once; it translates to the cookie's language as soon as it starts. */
function loadTranslator() {
  if (document.getElementById(SCRIPT_ID)) return;
  patchDomForTranslation();
  if (!document.getElementById(WIDGET_ID)) {
    const holder = document.createElement("div");
    holder.id = WIDGET_ID;
    holder.hidden = true;
    document.body.appendChild(holder);
  }
  window.googleTranslateElementInit = () => {
    const TranslateElement = window.google?.translate?.TranslateElement;
    if (!TranslateElement) return;
    new TranslateElement(
      {
        pageLanguage: SOURCE,
        includedLanguages: LANGUAGES.map((l) => l.code).join(","),
        autoDisplay: false,
      },
      WIDGET_ID,
    );
  };
  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.src =
    "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  document.body.appendChild(script);
}

/** Switches an already-running translator by driving Google's hidden language select. */
function switchRunningTranslator(code: string): boolean {
  const select = document.querySelector<HTMLSelectElement>(
    "select.goog-te-combo",
  );
  if (!select) return false;
  select.value = code;
  select.dispatchEvent(new Event("change"));
  return true;
}

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const [current, setCurrent] = useState(SOURCE);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Pick up a language chosen on an earlier page and keep translating.
  useEffect(() => {
    const code = readLanguage();
    setCurrent(code);
    if (code !== SOURCE) loadTranslator();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node))
        setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = useCallback(
    (code: string) => {
      setOpen(false);
      if (code === current) return;
      if (code === SOURCE) {
        // Back to English: clear the choice and reload the original page.
        writeLanguageCookie(null);
        window.location.reload();
        return;
      }
      writeLanguageCookie(code);
      setCurrent(code);
      if (!switchRunningTranslator(code)) loadTranslator();
    },
    [current],
  );

  const active = LANGUAGES.find((l) => l.code === current) ?? LANGUAGES[0];

  return (
    // notranslate: language names always stay in their own language.
    <div
      ref={rootRef}
      className={`notranslate relative ${className}`}
      translate="no"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${active.label}`}
        className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[0.9375rem] font-medium text-ink-soft transition-colors duration-200 hover:bg-sand hover:text-ink"
      >
        <Globe className="size-4" aria-hidden />
        <span className="uppercase">{active.code}</span>
        <ChevronDown
          className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Choose language"
          className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-line bg-white p-1.5 shadow-float"
        >
          {LANGUAGES.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === current}>
              <button
                type="button"
                lang={l.code}
                onClick={() => choose(l.code)}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[0.9375rem] text-ink transition-colors hover:bg-sand"
              >
                {l.flag}
                <span className="flex-1">{l.label}</span>
                {l.code === current && (
                  <Check className="size-4 text-amber" aria-hidden />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
