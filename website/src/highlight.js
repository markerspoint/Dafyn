// One small tokenizer for every sample on the site (JSX, Vue, Svelte, HTML, Kotlin, XML, Dart, YAML, shell).
// shortcut: regex, not a real parser per language; switch to Shiki if samples ever need exact grammars.
const KEYWORDS = 'import|from|export|default|const|let|var|function|return|if|else|new|class|fun|val|package|true|false|null|undefined|this|await|async|final|void';
const TOKEN = new RegExp([
  String.raw`(\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|(?<![:\w])\/\/[^\n]*|^[ \t]*#[^\n]*)`, // comment
  String.raw`('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|\`(?:\\.|[^\`\\])*\`)`, // string
  String.raw`(?<=<\/?)([A-Za-z][\w.:-]*)`, // tag
  String.raw`\b(${KEYWORDS})\b`, // keyword
  String.raw`((?:--)?[A-Za-z_$@:][\w$.-]*)(?=\s*=(?![=>])|:\s)`, // attribute, named argument, key
  String.raw`\b(0x[\da-fA-F]+|\d+(?:\.\d+)?)\b`, // number
  String.raw`\b([A-Z]\w*)\b`, // type or component
].join('|'), 'gm');
const KINDS = ['c', 's', 'tag', 'k', 'a', 'n', 't'];

/** Splits code into [kind, text] pairs; kind is '' for plain text. */
export function highlight(code) {
  const out = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    if (m.index > last) out.push(['', code.slice(last, m.index)]);
    out.push([KINDS[m.slice(1).findIndex((g) => g !== undefined)], m[0]]);
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push(['', code.slice(last)]);
  return out;
}
