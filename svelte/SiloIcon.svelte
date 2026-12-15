<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 9.5a6 6 0 0 1 12 0V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'/><path d='M6 9.5h12M6 14.5h12'/><path d='M10.5 20.5v-2a1.5 1.5 0 0 1 3 0v2'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6 9.5a6 6 0 0 1 12 0V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 9.5h12M6 14.5h12'/><path d='M10.5 21v-2.5a1.5 1.5 0 0 1 3 0V21z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 9.5a6 6 0 0 1 12 0V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6 9.5a6 6 0 0 1 12 0V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 9.5a6 6 0 0 1 12 0V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'/><path d='M6 9.5h12M6 14.5h12'/><path d='M10.5 20.5v-2a1.5 1.5 0 0 1 3 0v2'/></g>", "color": "<g fill=\"#ddd6fe\" stroke=\"none\"><path d='M6 9.5a6 6 0 0 1 12 0V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 9.5h12M6 14.5h12'/><path d='M10.5 21v-2.5a1.5 1.5 0 0 1 3 0V21z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 9.5a6 6 0 0 1 12 0V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
