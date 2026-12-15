<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.56' width='15.5' height='12.08' rx='3.65'/><path d='M9.26 7.56V5.96a1.6 1.6 0 0 1 1.6 -1.6h2.28A1.6 1.6 0 0 1 14.74 5.96v1.6'/><path d='M4.48 11.89h15.04M12 11.89v2.51'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='7.56' width='15.5' height='12.08' rx='3.65'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.48 11.89h15.04M12 11.89v2.51'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.56' width='15.5' height='12.08' rx='3.65'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.26 7.56V5.96a1.6 1.6 0 0 1 1.6 -1.6h2.28A1.6 1.6 0 0 1 14.74 5.96v1.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='7.56' width='15.5' height='12.08' rx='3.65'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.56' width='15.5' height='12.08' rx='3.65'/><path d='M9.26 7.56V5.96a1.6 1.6 0 0 1 1.6 -1.6h2.28A1.6 1.6 0 0 1 14.74 5.96v1.6'/><path d='M4.48 11.89h15.04M12 11.89v2.51'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
