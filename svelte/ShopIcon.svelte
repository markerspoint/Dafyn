<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.12 9.31L4.38 5.19Q4.75 4 6 4L18 4Q19.25 4 19.62 5.19L20.88 9.31Q21.25 10.5 20 10.5L4 10.5Q2.75 10.5 3.12 9.31z'/><path d='M4.5 11v7a2.5 2.5 0 0 0 2.5 2.5h10a2.5 2.5 0 0 0 2.5-2.5v-7'/><path d='M9.75 5v4.5M14.25 5v4.5'/><path d='M7.75 13.75h3.5v3.5h-3.5z'/><path d='M14.25 20.5v-5.75h2.5v5.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 5v4.5M14.25 5v4.5' stroke-width='1.5'/><path d='M7.75 13.75h3.5v3.5h-3.5z' fill='black'/><path d='M14.25 20.5v-5.75h2.5v5.75z' fill='black'/><path d='M4.5 11.5h15' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.12 9.31L4.38 5.19Q4.75 4 6 4L18 4Q19.25 4 19.62 5.19L20.88 9.31Q21.25 10.5 20 10.5L4 10.5Q2.75 10.5 3.12 9.31z'/><rect x='4.5' y='9' width='15' height='11.5' rx='2.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.12 9.31L4.38 5.19Q4.75 4 6 4L18 4Q19.25 4 19.62 5.19L20.88 9.31Q21.25 10.5 20 10.5L4 10.5Q2.75 10.5 3.12 9.31z'/><rect x='4.5' y='9' width='15' height='11.5' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.12 9.31L4.38 5.19Q4.75 4 6 4L18 4Q19.25 4 19.62 5.19L20.88 9.31Q21.25 10.5 20 10.5L4 10.5Q2.75 10.5 3.12 9.31z'/><path d='M4.5 11v7a2.5 2.5 0 0 0 2.5 2.5h10a2.5 2.5 0 0 0 2.5-2.5v-7'/><path d='M9.75 5v4.5M14.25 5v4.5'/><path d='M7.75 13.75h3.5v3.5h-3.5z'/><path d='M14.25 20.5v-5.75h2.5v5.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
