<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.97 8.26 11.15 4.16a1.7 1.7 0 0 1 1.7 0l7.18 4.11v1.18h-16.06z'/><rect x='3.5' y='17.47' width='17' height='2.6' rx='1.3'/><path d='M6.57 12.04v2.83M10.35 12.04v2.83M13.65 12.04v2.83M17.43 12.04v2.83'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.97 8.26 11.15 4.16a1.7 1.7 0 0 1 1.7 0l7.18 4.11v1.18h-16.06z'/><rect x='3.5' y='17.47' width='17' height='2.6' rx='1.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.57 12.04v2.83M10.35 12.04v2.83M13.65 12.04v2.83M17.43 12.04v2.83' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.97 8.26 11.15 4.16a1.7 1.7 0 0 1 1.7 0l7.18 4.11v1.18h-16.06z'/><rect x='3.5' y='17.47' width='17' height='2.6' rx='1.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.97 8.26 11.15 4.16a1.7 1.7 0 0 1 1.7 0l7.18 4.11v1.18h-16.06z'/><rect x='3.5' y='17.47' width='17' height='2.6' rx='1.3'/><path d='M6.57 12.04v2.83M10.35 12.04v2.83M13.65 12.04v2.83M17.43 12.04v2.83'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.97 8.26 11.15 4.16a1.7 1.7 0 0 1 1.7 0l7.18 4.11v1.18h-16.06z'/><rect x='3.5' y='17.47' width='17' height='2.6' rx='1.3'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.57 12.04v2.83M10.35 12.04v2.83M13.65 12.04v2.83M17.43 12.04v2.83' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
