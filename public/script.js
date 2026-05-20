const forms = document.querySelectorAll("[data-waitlist-form]");

function setNote(form, message, state) {
  const note = form.querySelector("[data-form-note]");
  if (!note) return;
  note.textContent = message;
  note.classList.remove("success", "error");
  if (state) note.classList.add(state);
}

function formPayload(form) {
  const data = new FormData(form);
  return {
    email: data.get("email"),
    company: data.get("company"),
    role: data.get("role"),
    reportType: data.get("reportType")
  };
}

forms.forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = form.querySelector("button[type='submit']");
    const originalLabel = button.textContent;
    button.disabled = true;
    button.textContent = "Joining...";
    setNote(form, "Saving your spot.", null);

    try {
      if (window.location.protocol === "file:") {
        saveBrowserWaitlist(formPayload(form));
        setNote(form, "You're on the preview waitlist. Start the server to save entries to data/waitlist.json.", "success");
        form.reset();
        return;
      }

      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formPayload(form))
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }
      setNote(form, `You're on the list. Current waitlist position: ${result.position}.`, "success");
      form.reset();
    } catch (error) {
      saveBrowserWaitlist(formPayload(form));
      setNote(form, "Saved in this browser preview. Start the server to save entries to data/waitlist.json.", "success");
    } finally {
      button.disabled = false;
      button.textContent = originalLabel;
    }
  });
});

function saveBrowserWaitlist(payload) {
  const key = "assurewright-waitlist-preview";
  const entries = JSON.parse(localStorage.getItem(key) || "[]");
  const email = String(payload.email || "").trim().toLowerCase();
  const existingIndex = entries.findIndex((entry) => entry.email === email);
  const entry = { ...payload, email, updatedAt: new Date().toISOString() };

  if (existingIndex >= 0) {
    entries[existingIndex] = { ...entries[existingIndex], ...entry };
  } else {
    entries.push({ ...entry, createdAt: entry.updatedAt });
  }

  localStorage.setItem(key, JSON.stringify(entries));
}
