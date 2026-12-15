<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 17.25C5 9.75 8 3.75 12 3.75s7 6 7 13.5z'/><rect x='3.5' y='17' width='17' height='3.25' rx='1.62'/><path d='M7.5 9h9M5.75 13.25h12.5'/><path d='M10.5 17v-0.5a1.5 1.5 0 0 1 3 0v0.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5 17.25C5 9.75 8 3.75 12 3.75s7 6 7 13.5z'/><rect x='3.5' y='17' width='17' height='3.25' rx='1.62'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 9h9M5.75 13.25h12.5'/><path d='M10.5 17.75v-1.25a1.5 1.5 0 0 1 3 0V17.75z' fill='black'/><path d='M4 17h16' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 17.25C5 9.75 8 3.75 12 3.75s7 6 7 13.5z'/><rect x='3.5' y='17' width='17' height='3.25' rx='1.62'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 17.25C5 9.75 8 3.75 12 3.75s7 6 7 13.5z'/><rect x='3.5' y='17' width='17' height='3.25' rx='1.62'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 17.25C5 9.75 8 3.75 12 3.75s7 6 7 13.5z'/><rect x='3.5' y='17' width='17' height='3.25' rx='1.62'/><path d='M7.5 9h9M5.75 13.25h12.5'/><path d='M10.5 17v-0.5a1.5 1.5 0 0 1 3 0v0.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
