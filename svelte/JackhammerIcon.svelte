<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.74' width='17' height='3.31' rx='1.65'/><rect x='8.22' y='7.05' width='7.56' height='8.5' rx='1.89'/><rect x='10.11' y='15.55' width='3.78' height='1.89' rx='0.47'/><path d='M12 17.43v2.83'/><path d='M10.82 10.35h2.36M10.82 12.71h2.36'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.69 7.05h6.61' stroke-width='1.5'/><path d='M10.82 10.35h2.36M10.82 12.71h2.36' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.74' width='17' height='3.31' rx='1.65'/><rect x='8.22' y='7.05' width='7.56' height='8.5' rx='1.89'/><rect x='10.11' y='15.55' width='3.78' height='1.89' rx='0.47'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.43v2.83'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.74' width='17' height='3.31' rx='1.65'/><rect x='8.22' y='7.05' width='7.56' height='8.5' rx='1.89'/><rect x='10.11' y='15.55' width='3.78' height='1.89' rx='0.47'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.74' width='17' height='3.31' rx='1.65'/><rect x='8.22' y='7.05' width='7.56' height='8.5' rx='1.89'/><rect x='10.11' y='15.55' width='3.78' height='1.89' rx='0.47'/><path d='M12 17.43v2.83'/><path d='M10.82 10.35h2.36M10.82 12.71h2.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
