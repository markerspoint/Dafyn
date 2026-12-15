<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 10L18.75 6.9Q20.5 5.75 20.5 7.5V16.5Q20.5 18.25 18.75 17.1L14 14H4a1.25 1.25 0 0 1-1.25-1.25v-1.5A1.25 1.25 0 0 1 4 10z'/><path d='M7 10V6.5M10 10V6.5M6 14v1.75a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2V14'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 10L18.75 6.9Q20.5 5.75 20.5 7.5V16.5Q20.5 18.25 18.75 17.1L14 14H4a1.25 1.25 0 0 1-1.25-1.25v-1.5A1.25 1.25 0 0 1 4 10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 10V6.5M10 10V6.5M6 14v1.75a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2V14'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14 10L18.75 6.9Q20.5 5.75 20.5 7.5V16.5Q20.5 18.25 18.75 17.1L14 14H4a1.25 1.25 0 0 1-1.25-1.25v-1.5A1.25 1.25 0 0 1 4 10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 10L18.75 6.9Q20.5 5.75 20.5 7.5V16.5Q20.5 18.25 18.75 17.1L14 14H4a1.25 1.25 0 0 1-1.25-1.25v-1.5A1.25 1.25 0 0 1 4 10z'/><path d='M7 10V6.5M10 10V6.5M6 14v1.75a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2V14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
