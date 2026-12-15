<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.3 3.25a2 2 0 0 1 1.4 0l5.5 2.1A2 2 0 0 1 19.5 7.2v4.3c0 4.4-2.9 7.6-6.8 9.25a2 2 0 0 1-1.4 0C7.4 19.1 4.5 15.9 4.5 11.5V7.2a2 2 0 0 1 1.3-1.85z'/><rect x='9' y='10.5' width='6' height='5' rx='1.25'/><path d='M10.75 10.5V9.75a.75.75 0 0 1 .75-.75h1a.75.75 0 0 1 .75.75v.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9' y='10.5' width='6' height='5' rx='1.25' fill='black' stroke-width='1.2'/><path d='M10.75 10.5V9.75a.75.75 0 0 1 .75-.75h1a.75.75 0 0 1 .75.75v.75' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.3 3.25a2 2 0 0 1 1.4 0l5.5 2.1A2 2 0 0 1 19.5 7.2v4.3c0 4.4-2.9 7.6-6.8 9.25a2 2 0 0 1-1.4 0C7.4 19.1 4.5 15.9 4.5 11.5V7.2a2 2 0 0 1 1.3-1.85z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.3 3.25a2 2 0 0 1 1.4 0l5.5 2.1A2 2 0 0 1 19.5 7.2v4.3c0 4.4-2.9 7.6-6.8 9.25a2 2 0 0 1-1.4 0C7.4 19.1 4.5 15.9 4.5 11.5V7.2a2 2 0 0 1 1.3-1.85z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.3 3.25a2 2 0 0 1 1.4 0l5.5 2.1A2 2 0 0 1 19.5 7.2v4.3c0 4.4-2.9 7.6-6.8 9.25a2 2 0 0 1-1.4 0C7.4 19.1 4.5 15.9 4.5 11.5V7.2a2 2 0 0 1 1.3-1.85z'/><rect x='9' y='10.5' width='6' height='5' rx='1.25'/><path d='M10.75 10.5V9.75a.75.75 0 0 1 .75-.75h1a.75.75 0 0 1 .75.75v.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
