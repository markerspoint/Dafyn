<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.9c0 -0.8 0.4 -1.5 1.1 -1.9l6.3 -3.9a2.2 2.2 0 0 1 2.2 0l6.3 3.9c0.7 0.4 1.1 1.1 1.1 1.9V17.7a2.5 2.5 0 0 1 -2.5 2.5h-12A2.5 2.5 0 0 1 3.5 17.7z'/><path d='M7.5 20.2v-7.25a1.5 1.5 0 0 1 1.5 -1.5h6a1.5 1.5 0 0 1 1.5 1.5v7.25'/><rect x='10' y='15.95' width='4' height='4.25' rx='1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 20.2v-7.25a1.5 1.5 0 0 1 1.5 -1.5h6a1.5 1.5 0 0 1 1.5 1.5v7.25z' stroke-width='2' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.9c0 -0.8 0.4 -1.5 1.1 -1.9l6.3 -3.9a2.2 2.2 0 0 1 2.2 0l6.3 3.9c0.7 0.4 1.1 1.1 1.1 1.9V17.7a2.5 2.5 0 0 1 -2.5 2.5h-12A2.5 2.5 0 0 1 3.5 17.7z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='15.95' width='4' height='4.25' rx='1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.9c0 -0.8 0.4 -1.5 1.1 -1.9l6.3 -3.9a2.2 2.2 0 0 1 2.2 0l6.3 3.9c0.7 0.4 1.1 1.1 1.1 1.9V17.7a2.5 2.5 0 0 1 -2.5 2.5h-12A2.5 2.5 0 0 1 3.5 17.7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.9c0 -0.8 0.4 -1.5 1.1 -1.9l6.3 -3.9a2.2 2.2 0 0 1 2.2 0l6.3 3.9c0.7 0.4 1.1 1.1 1.1 1.9V17.7a2.5 2.5 0 0 1 -2.5 2.5h-12A2.5 2.5 0 0 1 3.5 17.7z'/><path d='M7.5 20.2v-7.25a1.5 1.5 0 0 1 1.5 -1.5h6a1.5 1.5 0 0 1 1.5 1.5v7.25'/><rect x='10' y='15.95' width='4' height='4.25' rx='1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
