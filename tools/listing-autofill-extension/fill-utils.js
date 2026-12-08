/**
 * Heuristic form-fill (browser extension copy — keep in sync with autofill-heuristics.ts).
 */
function buildFillRules(values) {
  return [
    { keys: ["business", "company", "organization", "org", "name", "title", "firm"], value: values.businessName, inputTypes: ["text"] },
    { keys: ["legal", "registered"], value: values.legalName, inputTypes: ["text"] },
    { keys: ["slogan", "tagline", "motto"], value: values.slogan, inputTypes: ["text"] },
    { keys: ["phone", "tel", "mobile", "telephone", "fax"], value: values.phone, inputTypes: ["tel", "text"] },
    { keys: ["email", "e-mail", "mail"], value: values.email, inputTypes: ["email", "text"] },
    { keys: ["website", "url", "web", "homepage", "site"], value: values.website, inputTypes: ["url", "text"] },
    { keys: ["street", "address1", "address_1", "addr", "line1"], value: values.street, inputTypes: ["text"] },
    { keys: ["city", "locality", "town"], value: values.city, inputTypes: ["text"] },
    { keys: ["province", "region", "state", "territory"], value: values.region, inputTypes: ["text"] },
    { keys: ["postal", "zip", "postcode"], value: values.postalCode, inputTypes: ["text"] },
    { keys: ["country"], value: values.country, inputTypes: ["text"] },
    { keys: ["description", "about", "summary", "bio", "details", "overview"], value: values.descriptionMedium, inputTypes: ["textarea"] },
    { keys: ["service", "area", "coverage", "location"], value: values.serviceAreas, inputTypes: ["text", "textarea"] },
    { keys: ["category", "industry", "sector"], value: values.primaryCategory, inputTypes: ["text"] },
  ];
}

function scoreField(attr, rule) {
  const hay = attr.toLowerCase();
  let score = 0;
  for (const key of rule.keys) {
    if (hay.includes(key)) score += 10;
  }
  return score;
}

function matchInputToRule(attrs, rules) {
  const combined = `${attrs.name} ${attrs.id} ${attrs.placeholder} ${attrs.type}`;
  let best = null;
  let bestScore = 0;

  for (const rule of rules) {
    if (rule.inputTypes && attrs.tag === "textarea") {
      if (!rule.inputTypes.includes("textarea")) continue;
    } else if (rule.inputTypes && attrs.tag === "input") {
      if (!rule.inputTypes.includes(attrs.type) && !rule.inputTypes.includes("text")) continue;
    }

    const s = scoreField(combined, rule);
    if (s > bestScore) {
      bestScore = s;
      best = rule;
    }
  }

  return bestScore >= 10 ? best : null;
}

function fillFormOnPage(values) {
  const rules = buildFillRules(values);
  const result = { filled: 0, skipped: 0, fields: [] };
  const elements = document.querySelectorAll("input, textarea");

  for (const el of elements) {
    const tag = el.tagName.toLowerCase();
    if (tag === "input") {
      const type = el.type || "text";
      if (type === "hidden" || type === "submit" || type === "button" || type === "checkbox" || type === "radio") {
        result.skipped++;
        continue;
      }
    }

    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") {
      result.skipped++;
      continue;
    }

    if (el.value && el.value.trim().length > 0) {
      result.skipped++;
      continue;
    }

    const attrs = {
      name: el.getAttribute("name") || "",
      id: el.id || "",
      placeholder: el.getAttribute("placeholder") || "",
      type: el.type || "text",
      tag,
    };

    const rule = matchInputToRule(attrs, rules);
    if (!rule) {
      result.skipped++;
      continue;
    }

    el.focus();
    el.value = rule.value;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    result.filled++;
    result.fields.push(`${attrs.name || attrs.id || attrs.placeholder}`);
  }

  return result;
}

// Export for content script
if (typeof globalThis !== "undefined") {
  globalThis.GLC_FILL_UTILS = { fillFormOnPage, buildFillRules };
}
