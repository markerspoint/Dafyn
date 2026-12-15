<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.86' y='15.47' width='16.28' height='5.03' rx='2.49'/><rect x='5.54' y='10.44' width='12.93' height='5.03' rx='2.49'/><rect x='7.93' y='5.42' width='8.14' height='5.03' rx='2.49'/><path d='M10.32 20.5v-0.96a1.68 1.68 0 0 1 3.35 0v0.96'/><path d='M12 5.42V3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.01 15.47h11.97M8.41 10.44h7.18' stroke-width='1.6'/><path d='M10.32 20.5v-0.96a1.68 1.68 0 0 1 3.35 0v0.96z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.86' y='15.47' width='16.28' height='5.03' rx='2.49'/><rect x='5.54' y='10.44' width='12.93' height='5.03' rx='2.49'/><rect x='7.93' y='5.42' width='8.14' height='5.03' rx='2.49'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.42V3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.86' y='15.47' width='16.28' height='5.03' rx='2.49'/><rect x='5.54' y='10.44' width='12.93' height='5.03' rx='2.49'/><rect x='7.93' y='5.42' width='8.14' height='5.03' rx='2.49'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.86' y='15.47' width='16.28' height='5.03' rx='2.49'/><rect x='5.54' y='10.44' width='12.93' height='5.03' rx='2.49'/><rect x='7.93' y='5.42' width='8.14' height='5.03' rx='2.49'/><path d='M10.32 20.5v-0.96a1.68 1.68 0 0 1 3.35 0v0.96'/><path d='M12 5.42V3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
