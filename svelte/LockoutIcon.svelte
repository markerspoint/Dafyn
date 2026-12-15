<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='10.5' width='11' height='10.5' rx='3.25'/><path d='M5.75 10.5V7.75a2.75 2.75 0 0 1 5.5 0v2.75'/><rect x='15.5' y='9' width='5.75' height='11' rx='2'/><path d='M8.5 14.5v2.25'/><path d='M18.4 12.25h.01M17.75 16.5h1.25'/><path d='M11.25 7.25c3 0 5.25 1.25 7.15 4.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 14.5v2.25' stroke-width='2.2'/><path d='M18.4 12.25h.01' stroke-width='2.4'/><path d='M17.75 16.5h1.25' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='10.5' width='11' height='10.5' rx='3.25'/><rect x='15.5' y='9' width='5.75' height='11' rx='2'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 10.5V7.75a2.75 2.75 0 0 1 5.5 0v2.75'/><path d='M11.25 7.25c3 0 5.25 1.25 7.15 4.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='10.5' width='11' height='10.5' rx='3.25'/><rect x='15.5' y='9' width='5.75' height='11' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='10.5' width='11' height='10.5' rx='3.25'/><path d='M5.75 10.5V7.75a2.75 2.75 0 0 1 5.5 0v2.75'/><rect x='15.5' y='9' width='5.75' height='11' rx='2'/><path d='M8.5 14.5v2.25'/><path d='M18.4 12.25h.01M17.75 16.5h1.25'/><path d='M11.25 7.25c3 0 5.25 1.25 7.15 4.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
