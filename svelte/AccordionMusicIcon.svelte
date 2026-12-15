<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.11' width='4.36' height='13.78' rx='1.84'/><rect x='16.14' y='5.11' width='4.36' height='13.78' rx='1.84'/><path d='M7.86 7.41h8.27M7.86 16.59h8.27M10.62 7.41v9.19M13.38 7.41v9.19'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='5.11' width='4.36' height='13.78' rx='1.84'/><rect x='16.14' y='5.11' width='4.36' height='13.78' rx='1.84'/><path d='M7.86 7.41h8.27v9.19h-8.27z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 5.57v12.86M16.14 5.57v12.86' stroke-width='1.5'/><path d='M10.62 7.41v9.19M13.38 7.41v9.19' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.11' width='4.36' height='13.78' rx='1.84'/><rect x='16.14' y='5.11' width='4.36' height='13.78' rx='1.84'/><path d='M7.86 7.41h8.27v9.19h-8.27z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5.11' width='4.36' height='13.78' rx='1.84'/><rect x='16.14' y='5.11' width='4.36' height='13.78' rx='1.84'/><path d='M7.86 7.41h8.27v9.19h-8.27z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.11' width='4.36' height='13.78' rx='1.84'/><rect x='16.14' y='5.11' width='4.36' height='13.78' rx='1.84'/><path d='M7.86 7.41h8.27M7.86 16.59h8.27M10.62 7.41v9.19M13.38 7.41v9.19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
