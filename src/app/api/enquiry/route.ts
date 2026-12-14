// Forwards enquiries to the Google Form DNI already uses, so responses keep arriving in the same place.
const ENDPOINT =
  process.env.ENQUIRY_ENDPOINT ??
  "https://docs.google.com/forms/d/e/1FAIpQLSdXDixPrLw6M0yl4c-oveKBjEXuRF8-R9ju1Kgi2mpuzD7YTw/formResponse";

const entries = {
  name: "entry.1415629694",
  email: "entry.382445456",
  phone: "entry.2012113453",
  requirement: "entry.1395132965",
  message: "entry.2085497198",
} as const;

const limits = { name: 100, email: 150, phone: 30, requirement: 100, message: 3000 };

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== "object") return fail("The enquiry could not be read.", 400);
  if (data.company_url) return Response.json({ ok: true });

  const body = new URLSearchParams();
  for (const [key, entry] of Object.entries(entries)) {
    const k = key as keyof typeof entries;
    const value = typeof data[k] === "string" ? data[k].trim() : "";
    if (!value && k !== "message") return fail(`Please fill in the ${k} field.`, 400);
    if (value.length > limits[k]) return fail(`The ${k} field is too long.`, 400);
    if (k === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return fail("Please enter a valid email address.", 400);
    body.set(entry, value);
  }

  try {
    const res = await fetch(ENDPOINT, { method: "POST", body, signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(String(res.status));
  } catch (error) {
    console.error("Enquiry forwarding failed", error);
    return fail("Your enquiry was not sent.", 502);
  }
  return Response.json({ ok: true });
}
