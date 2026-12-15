<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.25c-.35 0-.7-.12-1-.36C6.9 16.7 3.25 13.4 3.25 9.1A4.6 4.6 0 0 1 7.85 4.5c1.7 0 3.1.85 4.15 2.25C13.05 5.35 14.45 4.5 16.15 4.5a4.6 4.6 0 0 1 4.6 4.6c0 4.3-3.65 7.6-7.75 10.79-.3.24-.65.36-1 .36z'/><path d='M6.75 12h2.25l1.5-2.5 2.5 4.75 1.5-2.25h2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 12h2.25l1.5-2.5 2.5 4.75 1.5-2.25h2.75' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.25c-.35 0-.7-.12-1-.36C6.9 16.7 3.25 13.4 3.25 9.1A4.6 4.6 0 0 1 7.85 4.5c1.7 0 3.1.85 4.15 2.25C13.05 5.35 14.45 4.5 16.15 4.5a4.6 4.6 0 0 1 4.6 4.6c0 4.3-3.65 7.6-7.75 10.79-.3.24-.65.36-1 .36z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 20.25c-.35 0-.7-.12-1-.36C6.9 16.7 3.25 13.4 3.25 9.1A4.6 4.6 0 0 1 7.85 4.5c1.7 0 3.1.85 4.15 2.25C13.05 5.35 14.45 4.5 16.15 4.5a4.6 4.6 0 0 1 4.6 4.6c0 4.3-3.65 7.6-7.75 10.79-.3.24-.65.36-1 .36z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.25c-.35 0-.7-.12-1-.36C6.9 16.7 3.25 13.4 3.25 9.1A4.6 4.6 0 0 1 7.85 4.5c1.7 0 3.1.85 4.15 2.25C13.05 5.35 14.45 4.5 16.15 4.5a4.6 4.6 0 0 1 4.6 4.6c0 4.3-3.65 7.6-7.75 10.79-.3.24-.65.36-1 .36z'/><path d='M6.75 12h2.25l1.5-2.5 2.5 4.75 1.5-2.25h2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
