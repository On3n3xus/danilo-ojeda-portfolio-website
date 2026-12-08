const fields = [
  ["address", "Property address", 200],
  ["size", "Square footage", 40],
  ["price", "Asking price", 80],
  ["occupancy", "Current occupancy", 160],
  ["email", "Reply email", 254],
  ["notes", "Notes", 2000],
];

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return new Response(null, { status: 405, headers: { Allow: "POST" } });
    }
    if (request.headers.get("origin") !== new URL(request.url).origin) {
      return new Response(null, { status: 403 });
    }
    if (!request.headers.get("content-type")?.startsWith("application/json")) {
      return new Response(null, { status: 415 });
    }

    const raw = await request.text();
    if (raw.length > 8192) return new Response(null, { status: 413 });
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return new Response(null, { status: 400 });
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) return new Response(null, { status: 400 });
    if (data.website) return new Response(null, { status: 400 });

    const values = fields.map(([name]) => typeof data[name] === "string" ? data[name].trim() : "");
    const email = values[4];
    if (fields.some(([name, , limit], index) =>
      values[index].length > limit || (name !== "notes" && !values[index])) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(null, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.PROPERTY_SUBMISSION_FROM;
    if (!apiKey || !from) return new Response(null, { status: 503 });

    const text = fields.map(([, label], index) => values[index] && `${label}: ${values[index]}`)
      .filter(Boolean).join("\n\n");
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: ["danilo@wyngroup.com"],
          reply_to: [email],
          subject: "Matching property submission",
          text,
        }),
        signal: AbortSignal.timeout(8000),
      });
      return new Response(null, { status: response.ok ? 204 : 502 });
    } catch {
      return new Response(null, { status: 502 });
    }
  },
};
