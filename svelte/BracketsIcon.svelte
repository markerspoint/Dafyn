<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.24 3.14H6.9a2.42 2.42 0 0 0 -2.42 2.42v12.88a2.42 2.42 0 0 0 2.42 2.42H8.24M15.76 3.14h1.34A2.42 2.42 0 0 1 19.51 5.56v12.88a2.42 2.42 0 0 1 -2.42 2.42H15.76'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.75H7.25a2.25 2.25 0 0 0-2.25 2.25v12a2.25 2.25 0 0 0 2.25 2.25H8.5M15.5 3.75h1.25A2.25 2.25 0 0 1 19 6v12a2.25 2.25 0 0 1-2.25 2.25H15.5' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.24 3.14H6.9a2.42 2.42 0 0 0 -2.42 2.42v12.88a2.42 2.42 0 0 0 2.42 2.42H8.24M15.76 3.14h1.34A2.42 2.42 0 0 1 19.51 5.56v12.88a2.42 2.42 0 0 1 -2.42 2.42H15.76' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.24 3.14H6.9a2.42 2.42 0 0 0 -2.42 2.42v12.88a2.42 2.42 0 0 0 2.42 2.42H8.24M15.76 3.14h1.34A2.42 2.42 0 0 1 19.51 5.56v12.88a2.42 2.42 0 0 1 -2.42 2.42H15.76'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.75H7.25a2.25 2.25 0 0 0-2.25 2.25v12a2.25 2.25 0 0 0 2.25 2.25H8.5M15.5 3.75h1.25A2.25 2.25 0 0 1 19 6v12a2.25 2.25 0 0 1-2.25 2.25H15.5' fill='none' stroke-width='3'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.75H7.25a2.25 2.25 0 0 0-2.25 2.25v12a2.25 2.25 0 0 0 2.25 2.25H8.5M15.5 3.75h1.25A2.25 2.25 0 0 1 19 6v12a2.25 2.25 0 0 1-2.25 2.25H15.5' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
