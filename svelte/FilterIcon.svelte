<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 4h15c.85 0 1.3 1 .75 1.65l-5.75 6.6v6.35c0 .4-.25.75-.6.9l-2.5 1.1c-.65.3-1.4-.2-1.4-.9v-7.45L3.75 5.65C3.2 5 3.65 4 4.5 4z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 4h15c.85 0 1.3 1 .75 1.65l-5.75 6.6v6.35c0 .4-.25.75-.6.9l-2.5 1.1c-.65.3-1.4-.2-1.4-.9v-7.45L3.75 5.65C3.2 5 3.65 4 4.5 4z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 4h15c.85 0 1.3 1 .75 1.65l-5.75 6.6v6.35c0 .4-.25.75-.6.9l-2.5 1.1c-.65.3-1.4-.2-1.4-.9v-7.45L3.75 5.65C3.2 5 3.65 4 4.5 4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 4h15c.85 0 1.3 1 .75 1.65l-5.75 6.6v6.35c0 .4-.25.75-.6.9l-2.5 1.1c-.65.3-1.4-.2-1.4-.9v-7.45L3.75 5.65C3.2 5 3.65 4 4.5 4z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
