import {
  LEGAL_STATIC_DATA,
  LEGAL_SLUGS,
  type LegalSlug,
} from "@/data/legal-docs-data";

export { LEGAL_SLUGS };
export type { LegalSlug };

export type LegalDocument = {
  slug: string;
  type: string;
  lang: string;
  title: string;
  html: string;
  updatedAt: string | null;
};

export type LegalIndex = {
  packageName: string;
  lang: string;
  documents: Array<{
    slug: string;
    type: string;
    title: string;
  }>;
};

const LEGAL_ORIGIN = "https://jcqkznspriizdmsbjvvj.supabase.co";
const LEGAL_PACKAGE = "fostudio0.github.io";
const TTL_MS = 72 * 60 * 60 * 1000;
const CACHE_KEY = "fo-studio-legal-cache-v2";

type CacheEntry = {
  fetchedAt: number;
  payload: unknown;
};

function readCache(): Record<string, CacheEntry> {
  if (typeof window === "undefined") {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, CacheEntry>) : {};
  } catch {
    return {};
  }
}

function writeCache(cache: Record<string, CacheEntry>) {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    return;
  }
}

function getCached<T>(key: string): T | null {
  const cache = readCache();
  const entry = cache[key];
  if (entry && Date.now() - entry.fetchedAt < TTL_MS) {
    return entry.payload as T;
  }
  return null;
}

function setCached<T>(key: string, payload: T) {
  const cache = readCache();
  cache[key] = { fetchedAt: Date.now(), payload };
  writeCache(cache);
}

function cleanLegalHtml(html: string): string {
  const edgeLinkRe = new RegExp(
    `https?://[^"']*/functions/v1/legal/${LEGAL_PACKAGE}/([a-z0-9-]+)(?:\\?[^"']*)?`,
    "g",
  );
  return html
    .replace(edgeLinkRe, (_match, slug) => `/${slug}/`)
    .replace(/\{\{\s*[a-z_]+\s*\}\}/gi, "")
    .replace(/FO\s*Studio/gi, "")
    .replace(/<strong>\s*<\/strong>/gi, "")
    .replace(/(<(?:p|li|h[1-6]|blockquote)[^>]*>)\s*,/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function getFallbackLegalIndex(lang: string): LegalIndex {
  const norm = lang === "tr" ? "tr" : "en";
  const data = LEGAL_STATIC_DATA.indexes[norm] || LEGAL_STATIC_DATA.indexes.tr;
  return {
    packageName: LEGAL_PACKAGE,
    lang: norm,
    documents: data.documents ?? [],
  };
}

export function getFallbackLegalDocument(lang: string, slug: string): LegalDocument {
  const norm = lang === "tr" ? "tr" : "en";
  const langDocs = LEGAL_STATIC_DATA.docs[norm] || LEGAL_STATIC_DATA.docs.tr;
  const docData = langDocs[slug] || LEGAL_STATIC_DATA.docs.tr[slug];
  if (!docData) {
    return {
      slug,
      type: "",
      lang: norm,
      title: slug,
      html: "<p>Belge hazırlanıyor.</p>",
      updatedAt: null,
    };
  }
  return {
    slug: docData.slug ?? slug,
    type: docData.type ?? "",
    lang: docData.lang ?? norm,
    title: docData.title ?? slug,
    html: cleanLegalHtml(docData.html ?? ""),
    updatedAt: docData.updated_at ?? null,
  };
}

async function fetchJson<T>(url: string, timeoutMs = 3500): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`Legal request failed (${res.status})`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchLegalIndex(lang: string): Promise<LegalIndex> {
  const cacheKey = `index:${lang}`;
  const cached = getCached<LegalIndex>(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const query = new URLSearchParams({ lang, format: "json" });
    const url = `${LEGAL_ORIGIN}/functions/v1/legal/${LEGAL_PACKAGE}?${query.toString()}`;

    const data = await fetchJson<{
      lang?: string;
      documents?: Array<{ slug: string; type: string; title: string }>;
    }>(url);

    const index: LegalIndex = {
      packageName: LEGAL_PACKAGE,
      lang: data.lang ?? lang,
      documents: data.documents ?? [],
    };

    setCached(cacheKey, index);
    return index;
  } catch {
    return getFallbackLegalIndex(lang);
  }
}

export async function fetchLegalDocument(
  lang: string,
  slug: string,
): Promise<LegalDocument> {
  const cacheKey = `doc:${lang}:${slug}`;
  const cached = getCached<LegalDocument>(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const query = new URLSearchParams({ lang, format: "json" });
    const url = `${LEGAL_ORIGIN}/functions/v1/legal/${LEGAL_PACKAGE}/${slug}?${query.toString()}`;

    const data = await fetchJson<{
      slug?: string;
      type?: string;
      lang?: string;
      title?: string;
      html?: string;
      updated_at?: string | null;
    }>(url);

    const doc: LegalDocument = {
      slug: data.slug ?? slug,
      type: data.type ?? "",
      lang: data.lang ?? lang,
      title: data.title ?? "",
      html: cleanLegalHtml(data.html ?? ""),
      updatedAt: data.updated_at ?? null,
    };

    setCached(cacheKey, doc);
    return doc;
  } catch {
    return getFallbackLegalDocument(lang, slug);
  }
}