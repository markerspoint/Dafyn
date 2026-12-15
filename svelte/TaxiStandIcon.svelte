<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='2.5' width='17' height='12.5' rx='4'/><path d='M7 10.5a1.75 1.75 0 0 1 1.1-1.6l1.05-2.5a1.75 1.75 0 0 1 1.6-1.15h2.5a1.75 1.75 0 0 1 1.6 1.15l1.05 2.5A1.75 1.75 0 0 1 17 10.5v1a.75.75 0 0 1-.75.75h-8.5A.75.75 0 0 1 7 11.5z'/><path d='M8.5 9h7'/><path d='M9 12.25v.75M15 12.25v.75'/><path d='M12 15v5.5M8.5 20.5h7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 10.5a1.75 1.75 0 0 1 1.1-1.6l1.05-2.5a1.75 1.75 0 0 1 1.6-1.15h2.5a1.75 1.75 0 0 1 1.6 1.15l1.05 2.5A1.75 1.75 0 0 1 17 10.5v1a.75.75 0 0 1-.75.75h-8.5A.75.75 0 0 1 7 11.5z' stroke-width='1.6'/><path d='M8.5 9h7' stroke-width='1.4'/><path d='M9 12.25v.75M15 12.25v.75' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='2.5' width='17' height='12.5' rx='4'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15v5.5M8.5 20.5h7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='2.5' width='17' height='12.5' rx='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='2.5' width='17' height='12.5' rx='4'/><path d='M7 10.5a1.75 1.75 0 0 1 1.1-1.6l1.05-2.5a1.75 1.75 0 0 1 1.6-1.15h2.5a1.75 1.75 0 0 1 1.6 1.15l1.05 2.5A1.75 1.75 0 0 1 17 10.5v1a.75.75 0 0 1-.75.75h-8.5A.75.75 0 0 1 7 11.5z'/><path d='M8.5 9h7'/><path d='M9 12.25v.75M15 12.25v.75'/><path d='M12 15v5.5M8.5 20.5h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
