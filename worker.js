/**
 * WoW Forever Toolkit — Cloudflare Worker proxy
 * Keep BLIZZARD_CLIENT_ID and BLIZZARD_CLIENT_SECRET in Worker secrets.
 * Never put either credential in the public GitHub Pages files.
 */
const ALLOWED_ORIGINS = new Set([
  "https://emyrailey-art.github.io",
]);
const REGIONS = new Set(["eu", "us", "kr", "tw"]);
let cachedToken = null;
let tokenExpiresAt = 0;

function corsHeaders(origin) {
  const allowed = ALLOWED_ORIGINS.has(origin) ? origin : "https://emyrailey-art.github.io";
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}
function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...corsHeaders(origin) },
  });
}
async function getToken(env) {
  if (cachedToken && Date.now() < tokenExpiresAt - 60000) return cachedToken;
  if (!env.BLIZZARD_CLIENT_ID || !env.BLIZZARD_CLIENT_SECRET) {
    throw new Error("Configuration Blizzard incomplète : secrets Cloudflare manquants.");
  }
  const credentials = btoa(`${env.BLIZZARD_CLIENT_ID}:${env.BLIZZARD_CLIENT_SECRET}`);
  const response = await fetch("https://oauth.battle.net/token", {
    method: "POST",
    headers: {
      "Authorization": `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.access_token) {
    throw new Error(`Authentification Blizzard impossible (${response.status}). Vérifie les identifiants de l’application.`);
  }
  cachedToken = data.access_token;
  tokenExpiresAt = Date.now() + (Number(data.expires_in) || 86400) * 1000;
  return cachedToken;
}
async function blizzardGet(base, path, namespace, token) {
  const url = new URL(path, base);
  url.searchParams.set("namespace", namespace);
  url.searchParams.set("locale", "en_GB");
  const response = await fetch(url.toString(), {
    headers: { "Authorization": `Bearer ${token}`, "Accept": "application/json" },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.detail || body.title || `Blizzard API : erreur ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return body;
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    const url = new URL(request.url);
    if (request.method !== "GET") return json({ error: "Méthode non autorisée." }, 405, origin);
    if (url.pathname === "/") return json({ service: "WoW Forever Toolkit API", status: "ok", endpoint: "/api/character?name=Dr&surname=Gang&region=eu" }, 200, origin);
    if (url.pathname !== "/api/character") return json({ error: "Route introuvable." }, 404, origin);
    if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origine non autorisée." }, 403, origin);

    const name = (url.searchParams.get("name") || "").trim();
    const surname = (url.searchParams.get("surname") || "").trim();
    const region = (url.searchParams.get("region") || "eu").toLowerCase();
    if (!name || !surname || name.length > 32 || surname.length > 32 || /[<>]/.test(name + surname)) {
      return json({ error: "Indique un prénom et un nom valides (32 caractères maximum chacun)." }, 400, origin);
    }
    if (!REGIONS.has(region)) return json({ error: "Région non prise en charge." }, 400, origin);

    try {
      const token = await getToken(env);
      const base = `https://${region}.api.blizzard.com`;
      const namespace = `profile-forever-${region}`;
      const slug = `${name}-${surname}`.normalize("NFC").toLocaleLowerCase();
      const root = `/profile/wow/character/${encodeURIComponent(slug)}`;
      const paths = [
        ["profile", root],
        ["equipment", `${root}/equipment`],
        ["specializations", `${root}/specializations`],
        ["statistics", `${root}/achievements/statistics`],
        ["appearance", `${root}/appearance`],
        ["media", `${root}/character-media`],
        ["professions", `${root}/professions`],
      ];
      const results = await Promise.allSettled(paths.map(([, path]) => blizzardGet(base, path, namespace, token)));
      const payload = {};
      const unavailable = {};
      results.forEach((result, index) => {
        const key = paths[index][0];
        if (result.status === "fulfilled") payload[key] = result.value;
        else unavailable[key] = { status: result.reason.status || 500, message: result.reason.message || "Donnée indisponible" };
      });
      if (!payload.profile) {
        const profileError = unavailable.profile || {};
        const status = profileError.status === 404 ? 404 : 502;
        const message = status === 404
          ? "Personnage introuvable. Vérifie le prénom, le nom et la région. Il faut être niveau 10 minimum et s'être déjà déconnecté du jeu."
          : profileError.message || "Impossible de récupérer le profil Blizzard.";
        return json({ error: message, unavailable }, status, origin);
      }
      return json({ character: payload, unavailable, fetchedAt: new Date().toISOString() }, 200, origin);
    } catch (error) {
      return json({ error: error.message || "Erreur inattendue du service." }, 502, origin);
    }
  },
};
