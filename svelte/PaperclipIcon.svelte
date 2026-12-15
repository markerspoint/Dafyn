<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.97 8.96v6.09a2.03 2.03 0 0 0 4.06 0V6.93a4.06 4.06 0 0 0 -8.12 0v8.12a6.09 6.09 0 0 0 12.16 0V7.94'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 9.17v5.67a1.89 1.89 0 0 0 3.78 0V7.28a3.78 3.78 0 0 0 -7.56 0v7.56a5.67 5.67 0 0 0 11.33 0V8.22' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.97 8.96v6.09a2.03 2.03 0 0 0 4.06 0V6.93a4.06 4.06 0 0 0 -8.12 0v8.12a6.09 6.09 0 0 0 12.16 0V7.94' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.97 8.96v6.09a2.03 2.03 0 0 0 4.06 0V6.93a4.06 4.06 0 0 0 -8.12 0v8.12a6.09 6.09 0 0 0 12.16 0V7.94'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 9.17v5.67a1.89 1.89 0 0 0 3.78 0V7.28a3.78 3.78 0 0 0 -7.56 0v7.56a5.67 5.67 0 0 0 11.33 0V8.22' fill='none' stroke-width='3'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 9.17v5.67a1.89 1.89 0 0 0 3.78 0V7.28a3.78 3.78 0 0 0 -7.56 0v7.56a5.67 5.67 0 0 0 11.33 0V8.22' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
