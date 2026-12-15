<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.19 14V5.25a1.75 1.75 0 0 1 3.5 0V9.5a1.75 1.75 0 0 1 3.5 0v1a1.75 1.75 0 0 1 3.5 0v3.75a6.25 6.25 0 0 1 -6.25 6.25h-1.4a6 6 0 0 1 -4.7 -2.25l-2.6 -3.25a1.7 1.7 0 0 1 2.55 -2.25z'/><path d='M12.69 9.5v3M16.19 10.5v2'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.19 14V5.25a1.75 1.75 0 0 1 3.5 0V9.5a1.75 1.75 0 0 1 3.5 0v1a1.75 1.75 0 0 1 3.5 0v3.75a6.25 6.25 0 0 1 -6.25 6.25h-1.4a6 6 0 0 1 -4.7 -2.25l-2.6 -3.25a1.7 1.7 0 0 1 2.55 -2.25z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.69 9.5v3M16.19 10.5v2' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.19 14V5.25a1.75 1.75 0 0 1 3.5 0V9.5a1.75 1.75 0 0 1 3.5 0v1a1.75 1.75 0 0 1 3.5 0v3.75a6.25 6.25 0 0 1 -6.25 6.25h-1.4a6 6 0 0 1 -4.7 -2.25l-2.6 -3.25a1.7 1.7 0 0 1 2.55 -2.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.19 14V5.25a1.75 1.75 0 0 1 3.5 0V9.5a1.75 1.75 0 0 1 3.5 0v1a1.75 1.75 0 0 1 3.5 0v3.75a6.25 6.25 0 0 1 -6.25 6.25h-1.4a6 6 0 0 1 -4.7 -2.25l-2.6 -3.25a1.7 1.7 0 0 1 2.55 -2.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.19 14V5.25a1.75 1.75 0 0 1 3.5 0V9.5a1.75 1.75 0 0 1 3.5 0v1a1.75 1.75 0 0 1 3.5 0v3.75a6.25 6.25 0 0 1 -6.25 6.25h-1.4a6 6 0 0 1 -4.7 -2.25l-2.6 -3.25a1.7 1.7 0 0 1 2.55 -2.25z'/><path d='M12.69 9.5v3M16.19 10.5v2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
