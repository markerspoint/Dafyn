<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.25v-.65c0-.4.2-.75.55-.95l6.95-3.95a2 2 0 0 1 2 0l6.95 3.95c.35.2.55.55.55.95v.65z'/><path d='M6 12.5v4.25M10 12.5v4.25M14 12.5v4.25M18 12.5v4.25'/><path d='M3.5 20.25h17'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 9.25v-.65c0-.4.2-.75.55-.95l6.95-3.95a2 2 0 0 1 2 0l6.95 3.95c.35.2.55.55.55.95v.65z'/><rect x='3' y='19.5' width='18' height='1.5' rx='0.75'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.9' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.25v-.65c0-.4.2-.75.55-.95l6.95-3.95a2 2 0 0 1 2 0l6.95 3.95c.35.2.55.55.55.95v.65z'/><rect x='3' y='19.5' width='18' height='1.5' rx='0.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 12.5v4.25M10 12.5v4.25M14 12.5v4.25M18 12.5v4.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.25v-.65c0-.4.2-.75.55-.95l6.95-3.95a2 2 0 0 1 2 0l6.95 3.95c.35.2.55.55.55.95v.65z'/><rect x='3' y='19.5' width='18' height='1.5' rx='0.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.25v-.65c0-.4.2-.75.55-.95l6.95-3.95a2 2 0 0 1 2 0l6.95 3.95c.35.2.55.55.55.95v.65z'/><path d='M6 12.5v4.25M10 12.5v4.25M14 12.5v4.25M18 12.5v4.25'/><path d='M3.5 20.25h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
