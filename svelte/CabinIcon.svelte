<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.82 10.38L10.89 4.79Q12 3.92 13.11 4.79L20.18 10.38Q20.91 10.96 19.97 10.96L4.03 10.96Q3.09 10.96 3.82 10.38z'/><path d='M4.97 10.96v6.8a1.88 1.88 0 0 0 1.88 1.88h10.32a1.88 1.88 0 0 0 1.88 -1.88v-6.8'/><path d='M5.67 13.54h2.81M15.52 13.54h2.81M5.67 16.82h2.81M15.52 16.82h2.81'/><path d='M10.36 19.63v-5.16h3.28v5.16'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.67 13.54h2.81M15.52 13.54h2.81M5.67 16.82h2.81M15.52 16.82h2.81'/><path d='M10.36 19.63v-5.16h3.28v5.16z' fill='black'/><path d='M5.2 10.96h13.6' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.82 10.38L10.89 4.79Q12 3.92 13.11 4.79L20.18 10.38Q20.91 10.96 19.97 10.96L4.03 10.96Q3.09 10.96 3.82 10.38z'/><rect x='4.97' y='9.78' width='14.07' height='9.85' rx='1.88'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.82 10.38L10.89 4.79Q12 3.92 13.11 4.79L20.18 10.38Q20.91 10.96 19.97 10.96L4.03 10.96Q3.09 10.96 3.82 10.38z'/><rect x='4.97' y='9.78' width='14.07' height='9.85' rx='1.88'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.82 10.38L10.89 4.79Q12 3.92 13.11 4.79L20.18 10.38Q20.91 10.96 19.97 10.96L4.03 10.96Q3.09 10.96 3.82 10.38z'/><path d='M4.97 10.96v6.8a1.88 1.88 0 0 0 1.88 1.88h10.32a1.88 1.88 0 0 0 1.88 -1.88v-6.8'/><path d='M5.67 13.54h2.81M15.52 13.54h2.81M5.67 16.82h2.81M15.52 16.82h2.81'/><path d='M10.36 19.63v-5.16h3.28v5.16'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
