<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 4.5c2.6-1.6 5-1.1 7.5 0s4.9 1.6 7.5 0v9.5c-2.6 1.6-5 1.1-7.5 0s-4.9-1.6-7.5 0z'/><path d='M4.75 4.5V21'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 4.5c2.6-1.6 5-1.1 7.5 0s4.9 1.6 7.5 0v9.5c-2.6 1.6-5 1.1-7.5 0s-4.9-1.6-7.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 4.5V21'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.75 4.5c2.6-1.6 5-1.1 7.5 0s4.9 1.6 7.5 0v9.5c-2.6 1.6-5 1.1-7.5 0s-4.9-1.6-7.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 4.5c2.6-1.6 5-1.1 7.5 0s4.9 1.6 7.5 0v9.5c-2.6 1.6-5 1.1-7.5 0s-4.9-1.6-7.5 0z'/><path d='M4.75 4.5V21'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
