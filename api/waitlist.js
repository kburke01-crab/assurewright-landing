module.exports = async function handler(request, response) {
  if (request.method !== "POST") {
    response.status(405).json({ error: "Method not allowed." });
    return;
  }

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    response.status(503).json({ error: "Waitlist is not connected yet." });
    return;
  }

  const payload = normalizePayload(request.body || {});
  if (!isEmail(payload.email)) {
    response.status(422).json({ error: "Enter a valid work email." });
    return;
  }

  try {
    const sheetResponse = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!sheetResponse.ok) {
      throw new Error(`Google Sheets returned ${sheetResponse.status}`);
    }

    const result = await sheetResponse.json().catch(() => ({ ok: true }));
    response.status(200).json({ ok: true, position: result.position || null });
  } catch (error) {
    response.status(502).json({ error: "Could not save the waitlist signup." });
  }
};

function normalizePayload(body) {
  return {
    timestamp: new Date().toISOString(),
    email: cleanText(body.email, 180).toLowerCase(),
    company: cleanText(body.company, 160),
    role: cleanText(body.role, 120),
    reportType: cleanText(body.reportType, 40),
    source: "assurewright-landing"
  };
}

function cleanText(value, max) {
  return String(value || "").trim().replace(/\s+/g, " ").slice(0, max);
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
