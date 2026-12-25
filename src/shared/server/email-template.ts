import { site } from "@/shared/config/site";

/** The parts that an email is made of, in the order they are given. */
export type EmailPart =
  | { type: "text"; text: string }
  /** Smaller and quieter, such as what to do if the email was not expected. */
  | { type: "note"; text: string }
  /** A one-time code, large and easy to select. */
  | { type: "code"; code: string }
  | { type: "button"; label: string; href: string }
  /** Labels with their values. `mono` is for what has to be copied exactly. */
  | { type: "details"; items: { label: string; value: string; mono?: boolean }[] }
  /** What somebody wrote, with its line breaks. */
  | { type: "message"; label: string; text: string };

export type EmailContent = {
  heading: string;
  /** What an inbox shows after the subject. */
  preview: string;
  parts: EmailPart[];
  /** Why the person gets this email. */
  reason: string;
};

// Mail apps don't know our Tailwind tokens, so these repeat shared/styles/tokens.css
const ink = "#0b0c0f";
const mist = "#e9edf0";
const card = "#fafbfc";
const hairline = "#d5dce3";
const quiet = "#4c5563";
const sans = "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const mono = "ui-monospace,SFMono-Regular,Menlo,Consolas,'Courier New',monospace";

/** For apps that support it. Others show the light colours, or change them on their own. */
const styles = `
:root { color-scheme: light dark; supported-color-schemes: light dark; }
a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; }
@media (max-width: 600px) {
  .outer { padding: 0 !important; }
  .inner { padding-left: 24px !important; padding-right: 24px !important; }
  .label, .value { display: block !important; width: auto !important; }
  .label { padding-bottom: 0 !important; }
  .value { padding-top: 2px !important; border-top: 0 !important; }
  .code { font-size: 32px !important; letter-spacing: 6px !important; }
}
@media (prefers-color-scheme: dark) {
  .page { background: #0b0c0f !important; }
  .card { background: #14161b !important; }
  .box { background: #262a33 !important; }
  .strong { color: #e9edf0 !important; }
  .quiet { color: #a3acba !important; }
  .line { border-color: #2b2f37 !important; }
  .button { background: #2f5cf0 !important; }
}`;

const entities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Parts hold what visitors typed, so everything goes through here on its way to the HTML. */
const escape = (text: string) => text.replace(/[&<>"']/g, (character) => entities[character]);
const withBreaks = (text: string) => escape(text).replace(/\r?\n/g, "<br>");

const table = (content: string, attributes = "") =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"${attributes}>${content}</table>`;

/** Email addresses and web addresses become links. */
function drawValue(value: string) {
  const href = /^https?:\/\/\S+$/i.test(value)
    ? value
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && `mailto:${value}`;
  if (!href) return withBreaks(value);
  return `<a class="strong" href="${escape(href)}" style="color:${ink};text-decoration:underline">${escape(value)}</a>`;
}

function drawDetails(items: Extract<EmailPart, { type: "details" }>["items"]) {
  const rows = items.map(({ label, value, mono: isMono }) => {
    const line = `border-top:1px solid ${hairline};padding:12px 0;font-size:15px;line-height:24px;vertical-align:top`;
    const font = isMono ? `font-family:${mono}` : "font-weight:500";
    return `<tr>
<td class="label line quiet" width="130" style="${line};color:${quiet}">${escape(label)}</td>
<td class="value line strong" style="${line};color:${ink};${font};word-break:break-word">${drawValue(value)}</td>
</tr>`;
  });
  return table(rows.join("\n"));
}

function drawPart(part: EmailPart) {
  switch (part.type) {
    case "text":
      return `<p class="strong" style="margin:0;font-size:16px;line-height:26px;color:${ink}">${withBreaks(part.text)}</p>`;
    case "note":
      return `<p class="quiet" style="margin:0;font-size:14px;line-height:22px;color:${quiet}">${withBreaks(part.text)}</p>`;
    case "code":
      return table(
        `<tr><td class="box code strong" align="center" bgcolor="${mist}" style="background:${mist};padding:24px 12px;font-family:${mono};font-size:40px;line-height:48px;letter-spacing:10px;font-weight:600;color:${ink}">${escape(part.code)}</td></tr>`,
      );
    case "button":
      return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td class="button" bgcolor="${ink}" style="background:${ink};border-radius:999px"><a href="${escape(part.href)}" style="display:inline-block;padding:12px 18px 12px 22px;font-size:15px;line-height:20px;font-weight:500;color:#ffffff;text-decoration:none">${escape(part.label)}&nbsp;&nbsp;<img src="${site.url}/email/arrow.png" width="16" height="16" alt="" style="border:0;vertical-align:-3px"></a></td></tr></table>`;
    case "details":
      return drawDetails(part.items);
    case "message":
      return `<p class="quiet" style="margin:0 0 8px;font-size:15px;line-height:24px;color:${quiet}">${escape(part.label)}</p>
${table(`<tr><td class="box strong" bgcolor="${mist}" style="background:${mist};padding:20px 24px;font-size:16px;line-height:26px;color:${ink};word-break:break-word">${withBreaks(part.text)}</td></tr>`)}`;
  }
}

function writePart(part: EmailPart) {
  switch (part.type) {
    case "text":
    case "note":
      return part.text;
    case "code":
      return part.code;
    case "button":
      return `${part.label}: ${part.href}`;
    case "details":
      return part.items.map(({ label, value }) => `${label}: ${value}`).join("\n");
    case "message":
      return `${part.label}:\n${part.text}`;
  }
}

/**
 * Makes an email in the style of the website, and the same as plain text for apps that don't
 * show HTML. Mail apps know little CSS: hence the tables and the styles on each element. The
 * pictures come from public/email on the live site.
 */
export function drawEmail({ heading, preview, parts, reason }: EmailContent) {
  const text = [heading, ...parts.map(writePart), `${site.name}\n${site.url}`, reason].join("\n\n");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<meta name="format-detection" content="telephone=no,date=no,address=no,email=no,url=no">
<title>${escape(heading)}</title>
<style>${styles}</style>
</head>
<body class="page" style="margin:0;padding:0;background:${mist};font-family:${sans};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden">${escape(preview)}${"&#847;&zwnj;&nbsp;".repeat(60)}</div>
${table(
  `<tr><td class="outer" align="center" style="padding:40px 16px;font-family:${sans}">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
${table(
  `<tr><td bgcolor="${ink}" style="background:${ink}"><a href="${site.url}" style="color:#ffffff;font-size:22px;font-weight:600;text-decoration:none"><img src="${site.url}/email/header.jpg" width="600" alt="${escape(site.name)}" style="display:block;width:100%;height:auto;border:0"></a></td></tr>
<tr><td class="card inner" bgcolor="${card}" style="background:${card};padding:40px 40px 16px">
<h1 class="strong" style="margin:0 0 24px;font-size:28px;line-height:36px;font-weight:500;letter-spacing:-0.7px;color:${ink}">${escape(heading)}</h1>
${table(parts.map((part) => `<tr><td style="padding:0 0 24px">${drawPart(part)}</td></tr>`).join("\n"))}
</td></tr>
<tr><td class="inner" style="padding:24px 40px 40px">
<p class="quiet" style="margin:0;font-size:13px;line-height:20px;color:${quiet}"><a class="strong" href="${site.url}" style="color:${ink};font-weight:500;text-decoration:none">${escape(site.name)}</a><br>${escape(reason)}</p>
</td></tr>`,
  ` style="max-width:600px;margin:0 auto;text-align:left"`,
)}
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>`,
  ` class="page" bgcolor="${mist}" style="background:${mist}"`,
)}
</body>
</html>`;

  return { html, text };
}
