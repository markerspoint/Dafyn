<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 9.13Q3.7 8.58 4.41 8.03L8.74 4.63Q9.45 4.08 9.45 4.98L9.45 12.18Q9.45 13.08 8.74 12.53Z'/><path d='M9.45 8.58L19.95 8.58L19.95 19.58'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 9.13Q3.7 8.58 4.41 8.03L8.74 4.63Q9.45 4.08 9.45 4.98L9.45 12.18Q9.45 13.08 8.74 12.53Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.45 8.58L19.95 8.58L19.95 19.58' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.41 9.13Q3.7 8.58 4.41 8.03L8.74 4.63Q9.45 4.08 9.45 4.98L9.45 12.18Q9.45 13.08 8.74 12.53Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 9.13Q3.7 8.58 4.41 8.03L8.74 4.63Q9.45 4.08 9.45 4.98L9.45 12.18Q9.45 13.08 8.74 12.53Z'/><path d='M9.45 8.58L19.95 8.58L19.95 19.58'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 9.13Q3.7 8.58 4.41 8.03L8.74 4.63Q9.45 4.08 9.45 4.98L9.45 12.18Q9.45 13.08 8.74 12.53Z'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.45 8.58L19.95 8.58L19.95 19.58' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
