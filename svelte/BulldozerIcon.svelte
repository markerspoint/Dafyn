<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8' y='15.5' width='12.5' height='5' rx='2.5'/><path d='M10 15.5V7.5a2 2 0 0 1 2-2h3a2 2 0 0 1 1.9 1.4l1.1 3.6h.75a1.5 1.5 0 0 1 1.5 1.5v3.5z'/><path d='M3.25 11.5a1 1 0 0 1 1-1h1.75v10h-1.75a1 1 0 0 1-1-1z'/><path d='M6 15.5h2'/><rect x='12' y='8' width='2.75' height='2.5' rx='0.75'/><path d='M10.5 18h7.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='12' y='8' width='2.75' height='2.5' rx='0.75' fill='black'/><path d='M10.5 18h7.5' stroke-width='1.5'/><path d='M9.5 15.5h10' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8' y='15.5' width='12.5' height='5' rx='2.5'/><path d='M10 15.5V7.5a2 2 0 0 1 2-2h3a2 2 0 0 1 1.9 1.4l1.1 3.6h.75a1.5 1.5 0 0 1 1.5 1.5v3.5z'/><path d='M3.25 11.5a1 1 0 0 1 1-1h1.75v10h-1.75a1 1 0 0 1-1-1z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 15.5h2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8' y='15.5' width='12.5' height='5' rx='2.5'/><path d='M10 15.5V7.5a2 2 0 0 1 2-2h3a2 2 0 0 1 1.9 1.4l1.1 3.6h.75a1.5 1.5 0 0 1 1.5 1.5v3.5z'/><path d='M3.25 11.5a1 1 0 0 1 1-1h1.75v10h-1.75a1 1 0 0 1-1-1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8' y='15.5' width='12.5' height='5' rx='2.5'/><path d='M10 15.5V7.5a2 2 0 0 1 2-2h3a2 2 0 0 1 1.9 1.4l1.1 3.6h.75a1.5 1.5 0 0 1 1.5 1.5v3.5z'/><path d='M3.25 11.5a1 1 0 0 1 1-1h1.75v10h-1.75a1 1 0 0 1-1-1z'/><path d='M6 15.5h2'/><rect x='12' y='8' width='2.75' height='2.5' rx='0.75'/><path d='M10.5 18h7.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
