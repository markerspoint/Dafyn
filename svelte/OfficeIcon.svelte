<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='10.03' height='15.5' rx='2.74'/><path d='M14.28 9.26h3.19a2.28 2.28 0 0 1 2.28 2.28v5.93a2.28 2.28 0 0 1 -2.28 2.28h-3.19'/><path d='M8.12 19.75v-3.65h2.28v3.65'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.67 8.12h3.19M7.67 11.77h3.19'/><path d='M17.01 12.91v2.74'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='4.25' width='10.03' height='15.5' rx='2.74'/><rect x='12' y='9.26' width='7.75' height='10.49' rx='2.28'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.67 8.12h3.19M7.67 11.77h3.19'/><path d='M8.12 19.75v-3.65h2.28v3.65z' fill='black'/><path d='M17.01 12.91v2.74'/><path d='M14.28 9.95v9.12' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='10.03' height='15.5' rx='2.74'/><rect x='12' y='9.26' width='7.75' height='10.49' rx='2.28'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='10.03' height='15.5' rx='2.74'/><rect x='12' y='9.26' width='7.75' height='10.49' rx='2.28'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='10.03' height='15.5' rx='2.74'/><path d='M14.28 9.26h3.19a2.28 2.28 0 0 1 2.28 2.28v5.93a2.28 2.28 0 0 1 -2.28 2.28h-3.19'/><path d='M7.67 8.12h3.19M7.67 11.77h3.19'/><path d='M8.12 19.75v-3.65h2.28v3.65'/><path d='M17.01 12.91v2.74'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
