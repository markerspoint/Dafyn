<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='15.25' width='17' height='5.25' rx='2.6'/><rect x='5.25' y='10' width='13.5' height='5.25' rx='2.6'/><rect x='7.75' y='4.75' width='8.5' height='5.25' rx='2.6'/><path d='M10.25 20.5v-1a1.75 1.75 0 0 1 3.5 0v1'/><path d='M12 4.75V2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 15.25h12.5M8.25 10h7.5' stroke-width='1.6'/><path d='M10.25 20.5v-1a1.75 1.75 0 0 1 3.5 0v1z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='15.25' width='17' height='5.25' rx='2.6'/><rect x='5.25' y='10' width='13.5' height='5.25' rx='2.6'/><rect x='7.75' y='4.75' width='8.5' height='5.25' rx='2.6'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.75V2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='15.25' width='17' height='5.25' rx='2.6'/><rect x='5.25' y='10' width='13.5' height='5.25' rx='2.6'/><rect x='7.75' y='4.75' width='8.5' height='5.25' rx='2.6'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='15.25' width='17' height='5.25' rx='2.6'/><rect x='5.25' y='10' width='13.5' height='5.25' rx='2.6'/><rect x='7.75' y='4.75' width='8.5' height='5.25' rx='2.6'/><path d='M10.25 20.5v-1a1.75 1.75 0 0 1 3.5 0v1'/><path d='M12 4.75V2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
