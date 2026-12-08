import type { FileMap } from "@/lib/types"

/**
 * Monta o documento que roda dentro do iframe do preview.
 *
 * O projeto do aluno vive só em memória, então `<link href="styles.css">` e
 * `<script src="script.js">` são substituídos pelo conteúdo dos arquivos.
 * Também injeta uma "ponte" que repassa `console.*` e erros para a aplicação via
 * `postMessage` e permite avaliar expressões digitadas no console da aula.
 * O iframe usa `sandbox="allow-scripts"` (sem same-origin): o código do aluno
 * nunca roda com acesso à página da plataforma.
 */

export const PREVIEW_MESSAGE_SOURCE = "kodable-preview"
export const CONSOLE_MESSAGE_SOURCE = "kodable-console"

export type PreviewMessage =
  | { source: typeof PREVIEW_MESSAGE_SOURCE; token: string; type: "log"; level: LogLevel; text: string }
  | { source: typeof PREVIEW_MESSAGE_SOURCE; token: string; type: "result"; ok: boolean; text: string }
  | { source: typeof PREVIEW_MESSAGE_SOURCE; token: string; type: "navigate"; path: string }

export type LogLevel = "log" | "info" | "warn" | "error"

export function findEntry(files: FileMap, preferred?: string): string | null {
  if (preferred && files[preferred] !== undefined) return preferred
  if (files["index.html"] !== undefined) return "index.html"
  return Object.keys(files).find((file) => file.endsWith(".html")) ?? null
}

function dirname(path: string) {
  const index = path.lastIndexOf("/")
  return index === -1 ? "" : path.slice(0, index)
}

/** Resolve `href` relativo ao arquivo HTML de entrada, como um navegador faria. */
export function resolvePath(from: string, href: string): string | null {
  if (/^([a-z]+:)?\/\//i.test(href) || href.startsWith("data:") || href.startsWith("#")) return null
  const clean = href.split(/[?#]/)[0]
  const parts = (clean.startsWith("/") ? clean.slice(1) : [dirname(from), clean].filter(Boolean).join("/")).split("/")
  const stack: string[] = []
  for (const part of parts) {
    if (part === "" || part === ".") continue
    if (part === "..") stack.pop()
    else stack.push(part)
  }
  return stack.join("/")
}

function escapeClosingTag(content: string, tag: "script" | "style") {
  return content.replace(new RegExp(`</${tag}`, "gi"), `<\\/${tag}`)
}

function bridgeScript(token: string) {
  // Este código roda dentro do iframe. Mantido em ES5-ish e sem dependências.
  return `<script>(function(){
  var TOKEN = ${JSON.stringify(token)};
  var SOURCE = ${JSON.stringify(PREVIEW_MESSAGE_SOURCE)};
  function fmt(value, depth){
    depth = depth || 0;
    try {
      if (value === undefined) return 'undefined';
      if (value === null) return 'null';
      if (typeof value === 'string') return depth ? JSON.stringify(value) : value;
      if (typeof value === 'function') return 'ƒ ' + (value.name || 'anonymous') + '()';
      if (typeof value === 'symbol' || typeof value === 'bigint') return String(value);
      if (value instanceof Error) return value.name + ': ' + value.message;
      if (typeof Element !== 'undefined' && value instanceof Element) {
        var tag = '<' + value.tagName.toLowerCase();
        if (value.id) tag += '#' + value.id;
        if (value.className && typeof value.className === 'string') tag += '.' + value.className.trim().split(/\\s+/).join('.');
        return tag + '>';
      }
      if (typeof value !== 'object') return String(value);
      if (depth > 2) return Array.isArray(value) ? '[…]' : '{…}';
      if (Array.isArray(value)) return '[' + value.map(function(v){ return fmt(v, depth + 1); }).join(', ') + ']';
      var keys = Object.keys(value);
      return '{' + keys.slice(0, 20).map(function(k){ return k + ': ' + fmt(value[k], depth + 1); }).join(', ') + (keys.length > 20 ? ', …' : '') + '}';
    } catch (e) { return String(value); }
  }
  function send(msg){ msg.source = SOURCE; msg.token = TOKEN; parent.postMessage(msg, '*'); }
  ['log','info','warn','error'].forEach(function(level){
    var original = console[level];
    console[level] = function(){
      var args = Array.prototype.slice.call(arguments);
      send({ type: 'log', level: level, text: args.map(function(a){ return fmt(a); }).join(' ') });
      if (original) original.apply(console, args);
    };
  });
  window.addEventListener('error', function(e){
    send({ type: 'log', level: 'error', text: (e.error && e.error.name ? e.error.name + ': ' : '') + e.message + (e.lineno ? ' (linha ' + e.lineno + ')' : '') });
  });
  window.addEventListener('unhandledrejection', function(e){
    send({ type: 'log', level: 'error', text: 'Promise rejeitada: ' + fmt(e.reason) });
  });
  window.addEventListener('message', function(e){
    var data = e.data;
    if (!data || data.source !== ${JSON.stringify(CONSOLE_MESSAGE_SOURCE)} || data.token !== TOKEN) return;
    try {
      var result = (0, eval)(data.code);
      send({ type: 'result', ok: true, text: fmt(result, 1) });
    } catch (err) {
      send({ type: 'result', ok: false, text: fmt(err) });
    }
  });
  document.addEventListener('click', function(e){
    var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link) return;
    var href = link.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^([a-z]+:)?\\/\\//i.test(href) || href.indexOf('mailto:') === 0) return;
    e.preventDefault();
    send({ type: 'navigate', path: href });
  });
})();</script>`
}

export function buildPreviewDocument(files: FileMap, token: string, entryPath?: string): string {
  const entry = findEntry(files, entryPath)

  if (!entry) {
    // Projeto sem HTML: roda os scripts numa página vazia para o console funcionar.
    const scripts = Object.keys(files)
      .filter((file) => file.endsWith(".js"))
      .map((file) => `<script data-file="${file}">${escapeClosingTag(files[file], "script")}</script>`)
      .join("\n")
    return `<!DOCTYPE html><html><head><meta charset="utf-8">${bridgeScript(token)}</head><body>${scripts}</body></html>`
  }

  let html = files[entry]

  html = html.replace(/<link\b[^>]*>/gi, (tag) => {
    if (!/rel\s*=\s*["']?stylesheet/i.test(tag)) return tag
    const href = tag.match(/href\s*=\s*["']([^"']+)["']/i)?.[1]
    const path = href ? resolvePath(entry, href) : null
    if (!path || files[path] === undefined) return tag
    return `<style data-file="${path}">\n${escapeClosingTag(files[path], "style")}\n</style>`
  })

  html = html.replace(/<script\b([^>]*)\bsrc\s*=\s*["']([^"']+)["']([^>]*)>\s*<\/script>/gi, (tag, before, src, after) => {
    const path = resolvePath(entry, src)
    if (!path || files[path] === undefined) return tag
    const attributes = `${before} ${after}`.replace(/\s+/g, " ").trim()
    return `<script ${attributes} data-file="${path}">\n${escapeClosingTag(files[path], "script")}\n</script>`
  })

  const bridge = bridgeScript(token)
  if (/<head[^>]*>/i.test(html)) return html.replace(/<head[^>]*>/i, (head) => `${head}${bridge}`)
  if (/<html[^>]*>/i.test(html)) return html.replace(/<html[^>]*>/i, (tag) => `${tag}<head>${bridge}</head>`)
  return `<!DOCTYPE html><html><head><meta charset="utf-8">${bridge}</head><body>${html}</body></html>`
}
