<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8.5l8 9.5M11.75 8.5l-8 9.5'/><path d='M15.5 6.25a2.1 2.1 0 0 1 4.2.05c0 .75-.4 1.3-.95 1.85L15.5 11.25h4.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8.5l8 9.5M11.75 8.5l-8 9.5' fill='none' stroke-width='3'/><path d='M15.5 6.25a2.1 2.1 0 0 1 4.2.05c0 .75-.4 1.3-.95 1.85L15.5 11.25h4.25' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.75 8.5l8 9.5M11.75 8.5l-8 9.5' fill='none' stroke-width='3'/><path d='M15.5 6.25a2.1 2.1 0 0 1 4.2.05c0 .75-.4 1.3-.95 1.85L15.5 11.25h4.25' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8.5l8 9.5M11.75 8.5l-8 9.5'/><path d='M15.5 6.25a2.1 2.1 0 0 1 4.2.05c0 .75-.4 1.3-.95 1.85L15.5 11.25h4.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
