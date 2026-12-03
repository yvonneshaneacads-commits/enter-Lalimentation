// Reads a recipe link and returns a structured draft, using the project AI integration.
// The transcript is not always available: when the page gives too little text the
// function returns needs_text so the app can ask the cook to paste the caption.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-session-id",
};

const MODEL = "deepseek/deepseek-v4-flash";
const ALLOWED_TAGS = [
  "dinner",
  "lunch",
  "breakfast",
  "dessert",
  "vegetarian",
  "one pot",
  "sunday",
  "quick",
  "freezer friendly",
  "to share",
  "make ahead",
  "baking",
  "weekend",
  "no cook",
];
const ALLOWED_UNITS = ["g", "kg", "ml", "l", "tbsp", "tsp", "cloves", "sprigs", "head", "bottle", "sheet"];
const MAX_TEXT = 20000;
const MAX_BYTES = 900_000;

type Source = {
  url: string;
  title: string | null;
  description: string | null;
  image: string | null;
  site: string | null;
  textLength: number;
};

type Draft = {
  title: string;
  description: string;
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  tags: string[];
  ingredients: Array<{ amount: number | null; unit: string | null; name: string }>;
  steps: string[];
  sourceUrl: string;
  sourcePlatform: string;
  sourceTitle: string | null;
  imageUrl: string | null;
};

class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function blockedHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, "");
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) return true;
  if (host === "metadata.google.internal" || host === "169.254.169.254") return true;
  const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
  }
  if (host.startsWith("[") || host.includes(":")) return true;
  return false;
}

function normalizeUrl(raw: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(raw.trim());
  } catch {
    throw new HttpError(400, "That doesn't look like a link.");
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new HttpError(400, "Only http and https links can be read.");
  }
  if (parsed.port && parsed.port !== "443" && parsed.port !== "80") {
    throw new HttpError(400, "That link uses a port we don't read.");
  }
  if (blockedHost(parsed.hostname)) {
    throw new HttpError(400, "That address is not a public web page.");
  }
  return parsed;
}

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function unescapeJson(value: string): string {
  try {
    return JSON.parse(`"${value.replace(/\\"/g, '\\"')}"`);
  } catch {
    return value.replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\u0026/g, "&");
  }
}

function metaContent(html: string, name: string): string | null {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp(`<meta[^>]+(?:property|name)\\s*=\\s*["']${escaped}["'][^>]*content\\s*=\\s*["']([^"']*)["']`, "i"),
    new RegExp(`<meta[^>]+content\\s*=\\s*["']([^"']*)["'][^>]*(?:property|name)\\s*=\\s*["']${escaped}["']`, "i"),
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) return decodeEntities(match[1]).trim();
  }
  return null;
}

function pageText(html: string): string {
  const withoutScripts = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ");
  return decodeEntities(withoutScripts.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchPage(url: URL): Promise<{ html: string; finalUrl: string; contentType: string }> {
  let current = url;
  for (let hop = 0; hop < 4; hop += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    let response: Response;
    try {
      response = await fetch(current.toString(), {
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "user-agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36",
          accept: "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
          "accept-language": "en,fr;q=0.8",
        },
      });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") throw new HttpError(504, "The page took too long to answer.");
      throw new HttpError(502, "Could not reach that page.");
    } finally {
      clearTimeout(timer);
    }

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) throw new HttpError(502, "That link redirected somewhere unreadable.");
      current = normalizeUrl(new URL(location, current).toString());
      continue;
    }
    if (!response.ok) throw new HttpError(502, `The page answered with status ${response.status}.`);

    const contentType = response.headers.get("content-type") ?? "";
    if (!/text\/html|application\/json|text\/plain/i.test(contentType)) {
      throw new HttpError(400, "That link is not a readable web page.");
    }
    const reader = response.body?.getReader();
    if (!reader) return { html: "", finalUrl: current.toString(), contentType };
    let received = 0;
    const chunks: Uint8Array[] = [];
    while (received < MAX_BYTES) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        chunks.push(value);
        received += value.byteLength;
      }
    }
    await reader.cancel().catch(() => undefined);
    const merged = new Uint8Array(Math.min(received, MAX_BYTES));
    let offset = 0;
    for (const chunk of chunks) {
      if (offset >= merged.length) break;
      merged.set(chunk.subarray(0, merged.length - offset), offset);
      offset += chunk.byteLength;
    }
    return { html: new TextDecoder().decode(merged), finalUrl: current.toString(), contentType };
  }
  throw new HttpError(502, "That link redirected too many times.");
}

function platformOf(hostname: string): string {
  if (hostname.includes("youtube.com") || hostname.includes("youtu.be")) return "youtube";
  if (hostname.includes("pinterest.")) return "pinterest";
  if (hostname.includes("instagram.")) return "instagram";
  return "web";
}

async function extract(url: URL): Promise<{ source: Source; text: string }> {
  const { html, finalUrl } = await fetchPage(url);
  const platform = platformOf(url.hostname);

  if (platform === "pinterest") {
    try {
      const oembed = await fetch(`https://www.pinterest.com/oembed.json?url=${encodeURIComponent(finalUrl)}`, {
        headers: { accept: "application/json" },
      });
      if (oembed.ok) {
        const data = (await oembed.json()) as { title?: string; thumbnail_url?: string };
        const title = data.title ?? null;
        const description = metaContent(html, "og:description") ?? metaContent(html, "description");
        const text = [title, description, pageText(html).slice(0, 12000)].filter(Boolean).join("\n\n");
        return {
          source: {
            url: finalUrl,
            title,
            description,
            image: data.thumbnail_url ?? metaContent(html, "og:image"),
            site: "Pinterest",
            textLength: text.length,
          },
          text,
        };
      }
    } catch {
      // Fall through to the generic meta extraction.
    }
  }

  let title = metaContent(html, "og:title") ?? metaContent(html, "twitter:title");
  let description = metaContent(html, "og:description") ?? metaContent(html, "description") ?? metaContent(html, "twitter:description");
  const image = metaContent(html, "og:image") ?? metaContent(html, "twitter:image");

  if (/<title[^>]*>/i.test(html) && !title) {
    const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (match?.[1]) title = decodeEntities(match[1]).replace(/\s+/g, " ").trim();
  }

  let bodyText = "";
  if (platform === "youtube") {
    const shortDescription = html.match(/"shortDescription":"([\s\S]*?)","isCrawlable"/);
    const owner = html.match(/"ownerChannelName":"([^"]+)"/);
    if (shortDescription?.[1]) {
      const decoded = unescapeJson(shortDescription[1]);
      bodyText = [decoded, owner?.[1] ? `Channel: ${owner[1]}` : ""].filter(Boolean).join("\n\n");
      if (!description) description = shortDescription[1].slice(0, 400);
    }
  }

  if (!bodyText) {
    bodyText = pageText(html).slice(0, 12000);
  }

  const text = [title, description, bodyText].filter(Boolean).join("\n\n").slice(0, MAX_TEXT);

  return {
    source: {
      url: finalUrl,
      title,
      description,
      image,
      site: url.hostname.replace(/^www\./, ""),
      textLength: text.length,
    },
    text,
  };
}

function coerceNumber(value: unknown, min: number, max: number, fallback: number): number {
  const parsed = typeof value === "number" ? value : Number.parseFloat(String(value ?? ""));
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, Math.round(parsed)));
}

function normalizeDraft(raw: unknown, source: Source, platform: string): Draft {
  const data = (raw ?? {}) as Record<string, unknown>;
  const ingredientsRaw = Array.isArray(data.ingredients) ? data.ingredients : [];
  const stepsRaw = Array.isArray(data.steps) ? data.steps : [];
  const tagsRaw = Array.isArray(data.tags) ? data.tags : [];

  const ingredients = ingredientsRaw
    .map((item) => {
      const entry = (item ?? {}) as Record<string, unknown>;
      const name = typeof entry.name === "string" ? entry.name.trim().slice(0, 120) : "";
      if (!name) return null;
      const amountValue = typeof entry.amount === "number" ? entry.amount : Number.parseFloat(String(entry.amount ?? ""));
      const unitValue = typeof entry.unit === "string" ? entry.unit.toLowerCase().trim() : "";
      return {
        name,
        amount: Number.isFinite(amountValue) && amountValue > 0 ? Math.round(amountValue * 100) / 100 : null,
        unit: ALLOWED_UNITS.includes(unitValue) ? unitValue : null,
      };
    })
    .filter((item): item is { name: string; amount: number | null; unit: string | null } => Boolean(item))
    .slice(0, 40);

  const steps = stepsRaw
    .map((step) => (typeof step === "string" ? step.trim().slice(0, 900) : ""))
    .filter(Boolean)
    .slice(0, 30);

  return {
    title: typeof data.title === "string" && data.title.trim() ? data.title.trim().slice(0, 200) : source.title ?? "Untitled recipe",
    description: typeof data.description === "string" ? data.description.trim().slice(0, 500) : "",
    servings: coerceNumber(data.servings, 1, 50, 4),
    prepMinutes: coerceNumber(data.prep_minutes ?? data.prepMinutes, 0, 600, 0),
    cookMinutes: coerceNumber(data.cook_minutes ?? data.cookMinutes, 0, 600, 0),
    tags: tagsRaw
      .map((tag) => (typeof tag === "string" ? tag.toLowerCase().trim() : ""))
      .filter((tag): tag is string => ALLOWED_TAGS.includes(tag))
      .filter((tag, index, list) => list.indexOf(tag) === index)
      .slice(0, 4),
    ingredients,
    steps,
    sourceUrl: source.url,
    sourcePlatform: platform,
    sourceTitle: source.title,
    imageUrl: source.image,
  };
}

async function structureWithAI(text: string, source: Source, platform: string): Promise<Draft> {
  const token = Deno.env.get("AI_API_TOKEN_6f4350ff72db");
  if (!token) throw new HttpError(500, "The recipe reader is not configured yet.");

  const system = [
    "You turn recipe text from a video, pin or blog into a clean recipe draft for a family cookbook.",
    "Answer with JSON only, no markdown fences, using this shape:",
    '{"title":string,"description":string,"servings":number,"prep_minutes":number,"cook_minutes":number,',
    `"tags":string[],"ingredients":[{"name":string,"amount":number|null,"unit":string|null}],"steps":string[]}`,
    `Use only these tags: ${ALLOWED_TAGS.join(", ")}.`,
    `Use only these units: ${ALLOWED_UNITS.join(", ")} (or null). Amounts are plain numbers, e.g. 0.5 or 250.`,
    "Keep the recipe in the language of the source text.",
    "Do not invent quantities or steps that the text does not support; if a value is unknown use null or 0.",
    "Steps are short, imperative, and each one is a complete instruction.",
    "If the text contains no actual recipe, return the fields you can and an empty steps array.",
  ].join(" ");

  const user = [
    `Source: ${source.url}`,
    source.title ? `Title on the page: ${source.title}` : "",
    `Text from the page:\n${text.slice(0, MAX_TEXT)}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45000);
  let response: Response;
  try {
    response = await fetch("https://api.enter.pro/code/api/v1/ai/chat/completions", {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "X-Session-ID": crypto.randomUUID(),
        "X-Enter-Project-ID": "6f4350ff72db46e48ce51e4df631b240",
      },
      body: JSON.stringify({
        model: MODEL,
        stream: false,
        temperature: 0.2,
        max_tokens: 1800,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw new HttpError(504, "The recipe reader timed out.");
    throw new HttpError(502, "The recipe reader is not reachable.");
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    const message = body.match(/"message"\s*:\s*"([^"]+)"/)?.[1] ?? `status ${response.status}`;
    console.error("AI request failed", response.status, message);
    throw new HttpError(502, "The recipe reader could not finish that link.");
  }

  const payload = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
  const content = payload.choices?.[0]?.message?.content ?? "";
  const start = content.indexOf("{");
  const end = content.lastIndexOf("}");
  if (start === -1 || end <= start) throw new HttpError(502, "The recipe reader returned an unreadable answer.");

  let parsed: unknown;
  try {
    parsed = JSON.parse(content.slice(start, end + 1));
  } catch {
    throw new HttpError(502, "The recipe reader returned an unreadable answer.");
  }

  const draft = normalizeDraft(parsed, source, platform);
  if (!draft.ingredients.length && !draft.steps.length) {
    throw new HttpError(422, "That page mentions food but doesn't contain a full recipe.");
  }
  return draft;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (req.method !== "POST") return json({ error: { message: "Use POST." } }, 405);

  try {
    const body = (await req.json().catch(() => null)) as { url?: unknown; text?: unknown } | null;
    if (!body || typeof body.url !== "string" || !body.url.trim()) {
      throw new HttpError(400, "Paste a link first.");
    }
    const pastedText = typeof body.text === "string" ? body.text.trim().slice(0, MAX_TEXT) : "";
    const url = normalizeUrl(body.url);

    const { source, text } = await extract(url);
    const combined = [pastedText, text].filter(Boolean).join("\n\n").slice(0, MAX_TEXT);
    const platform = platformOf(url.hostname);

    if (combined.replace(/\s+/g, " ").length < 120) {
      return json({
        ok: false,
        reason: "needs_text",
        source,
        message:
          "That page doesn't share the recipe text with other apps. Paste the caption, description or transcript, and the recipe reader will tidy it for you.",
      });
    }

    const draft = await structureWithAI(combined, source, platform);
    return json({ ok: true, draft, source, usedPastedText: Boolean(pastedText) });
  } catch (error) {
    if (error instanceof HttpError) {
      return json({ error: { message: error.message } }, error.status);
    }
    console.error("import-recipe failed", error);
    return json({ error: { message: "Something went wrong while reading that link." } }, 500);
  }
});
