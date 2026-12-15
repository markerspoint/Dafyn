<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='3.5' width='10' height='3.5' rx='1.5'/><path d='M6.87 7.48Q7 7 7.5 7L16.5 7Q17 7 17.13 7.48L20.11 18.55Q20.5 20 19 20L5 20Q3.5 20 3.89 18.55z'/><path d='M10.25 9.75 9.25 17M13.75 9.75l1 7.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 7h12' stroke-width='1.5'/><path d='M10.25 9.75 9.25 17M13.75 9.75l1 7.25' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='3.5' width='10' height='3.5' rx='1.5'/><path d='M6.87 7.48Q7 7 7.5 7L16.5 7Q17 7 17.13 7.48L20.11 18.55Q20.5 20 19 20L5 20Q3.5 20 3.89 18.55z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7' y='3.5' width='10' height='3.5' rx='1.5'/><path d='M6.87 7.48Q7 7 7.5 7L16.5 7Q17 7 17.13 7.48L20.11 18.55Q20.5 20 19 20L5 20Q3.5 20 3.89 18.55z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='3.5' width='10' height='3.5' rx='1.5'/><path d='M6.87 7.48Q7 7 7.5 7L16.5 7Q17 7 17.13 7.48L20.11 18.55Q20.5 20 19 20L5 20Q3.5 20 3.89 18.55z'/><path d='M10.25 9.75 9.25 17M13.75 9.75l1 7.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
