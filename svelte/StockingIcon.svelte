<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.06 7.38V12.64L7.28 15.42a2.97 2.97 0 0 0 4.2 4.2l4.16 -4.16A2.74 2.74 0 0 0 16.46 13.5V7.38z'/><rect x='8.92' y='3.5' width='8.68' height='3.88' rx='1.6'/><path d='M8.69 15.15l3.2 3.2'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10.06 7.38V12.64L7.28 15.42a2.97 2.97 0 0 0 4.2 4.2l4.16 -4.16A2.74 2.74 0 0 0 16.46 13.5V7.38z'/><rect x='8.92' y='3.5' width='8.68' height='3.88' rx='1.6'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.83 7.38h7.31' stroke-width='1.5'/><path d='M9.38 15.83l1.83 1.83' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.06 7.38V12.64L7.28 15.42a2.97 2.97 0 0 0 4.2 4.2l4.16 -4.16A2.74 2.74 0 0 0 16.46 13.5V7.38z'/><rect x='8.92' y='3.5' width='8.68' height='3.88' rx='1.6'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.06 7.38V12.64L7.28 15.42a2.97 2.97 0 0 0 4.2 4.2l4.16 -4.16A2.74 2.74 0 0 0 16.46 13.5V7.38z'/><rect x='8.92' y='3.5' width='8.68' height='3.88' rx='1.6'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.06 7.38V12.64L7.28 15.42a2.97 2.97 0 0 0 4.2 4.2l4.16 -4.16A2.74 2.74 0 0 0 16.46 13.5V7.38z'/><rect x='8.92' y='3.5' width='8.68' height='3.88' rx='1.6'/><path d='M8.69 15.15l3.2 3.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
