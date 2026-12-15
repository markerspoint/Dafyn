<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.47' width='8.03' height='7.79' rx='1.89'/><rect x='12.47' y='12.47' width='8.03' height='7.79' rx='1.89'/><rect x='7.99' y='3.74' width='8.03' height='7.79' rx='1.89'/><path d='M7.51 12.71v1.89M16.49 12.71v1.89M12 3.97v1.89'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='12.47' width='8.03' height='7.79' rx='1.89'/><rect x='12.47' y='12.47' width='8.03' height='7.79' rx='1.89'/><rect x='7.99' y='3.74' width='8.03' height='7.79' rx='1.89'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.51 12.71v1.89M16.49 12.71v1.89M12 3.97v1.89'/><path d='M3.5 11.76h17' stroke-width='1.5'/><path d='M12 12v8.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.47' width='8.03' height='7.79' rx='1.89'/><rect x='12.47' y='12.47' width='8.03' height='7.79' rx='1.89'/><rect x='7.99' y='3.74' width='8.03' height='7.79' rx='1.89'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='12.47' width='8.03' height='7.79' rx='1.89'/><rect x='12.47' y='12.47' width='8.03' height='7.79' rx='1.89'/><rect x='7.99' y='3.74' width='8.03' height='7.79' rx='1.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.47' width='8.03' height='7.79' rx='1.89'/><rect x='12.47' y='12.47' width='8.03' height='7.79' rx='1.89'/><rect x='7.99' y='3.74' width='8.03' height='7.79' rx='1.89'/><path d='M7.51 12.71v1.89M16.49 12.71v1.89M12 3.97v1.89'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
