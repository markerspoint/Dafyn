<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9L3 9Q3 8 3.88 7.54L10.89 3.83Q12 3.25 13.11 3.83L20.12 7.54Q21 8 21 9L21 9Q21 10 20 10L4 10Q3 10 3 9z'/><path d='M4.75 10v10.5h14.5V10'/><path d='M10.5 20.5v-3.5a1.5 1.5 0 0 1 3 0v3.5'/><path d='M7.5 13.25v4.5M16.5 13.25v4.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 20.5v-3.5a1.5 1.5 0 0 1 3 0v3.5z' fill='black'/><path d='M7.5 13.25v4.5M16.5 13.25v4.5'/><path d='M4.5 10.6h15' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9L3 9Q3 8 3.88 7.54L10.89 3.83Q12 3.25 13.11 3.83L20.12 7.54Q21 8 21 9L21 9Q21 10 20 10L4 10Q3 10 3 9z'/><rect x='4.5' y='10' width='15' height='10.5' rx='1.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 9L3 9Q3 8 3.88 7.54L10.89 3.83Q12 3.25 13.11 3.83L20.12 7.54Q21 8 21 9L21 9Q21 10 20 10L4 10Q3 10 3 9z'/><rect x='4.5' y='10' width='15' height='10.5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 9L3 9Q3 8 3.88 7.54L10.89 3.83Q12 3.25 13.11 3.83L20.12 7.54Q21 8 21 9L21 9Q21 10 20 10L4 10Q3 10 3 9z'/><path d='M4.75 10v10.5h14.5V10'/><path d='M10.5 20.5v-3.5a1.5 1.5 0 0 1 3 0v3.5'/><path d='M7.5 13.25v4.5M16.5 13.25v4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
