<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 7.71V7.17a4.29 4.29 0 0 1 4.29 -4.29H7.71M16.29 2.88h0.54a4.29 4.29 0 0 1 4.29 4.29V7.71M21.12 16.29v0.54a4.29 4.29 0 0 1 -4.29 4.29H16.29M7.71 21.12h-0.54a4.29 4.29 0 0 1 -4.29 -4.29V16.29'/><rect x='7.17' y='7.17' width='4.29' height='4.29' rx='1.61'/><rect x='12.54' y='12.54' width='4.29' height='4.29' rx='1.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.5' y='7.5' width='4' height='4' rx='1.5'/><rect x='12.5' y='12.5' width='4' height='4' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8V7.5a4 4 0 0 1 4-4H8M16 3.5h.5a4 4 0 0 1 4 4V8M20.5 16v.5a4 4 0 0 1-4 4H16M8 20.5h-.5a4 4 0 0 1-4-4V16'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.17' y='7.17' width='4.29' height='4.29' rx='1.61'/><rect x='12.54' y='12.54' width='4.29' height='4.29' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 7.71V7.17a4.29 4.29 0 0 1 4.29 -4.29H7.71M16.29 2.88h0.54a4.29 4.29 0 0 1 4.29 4.29V7.71M21.12 16.29v0.54a4.29 4.29 0 0 1 -4.29 4.29H16.29M7.71 21.12h-0.54a4.29 4.29 0 0 1 -4.29 -4.29V16.29'/><rect x='7.17' y='7.17' width='4.29' height='4.29' rx='1.61'/><rect x='12.54' y='12.54' width='4.29' height='4.29' rx='1.61'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.5' y='7.5' width='4' height='4' rx='1.5'/><rect x='12.5' y='12.5' width='4' height='4' rx='1.5'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8V7.5a4 4 0 0 1 4-4H8M16 3.5h.5a4 4 0 0 1 4 4V8M20.5 16v.5a4 4 0 0 1-4 4H16M8 20.5h-.5a4 4 0 0 1-4-4V16'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
