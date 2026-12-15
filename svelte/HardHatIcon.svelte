<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 13.96V12.81a6.43 6.43 0 0 1 12.86 0v1.15'/><rect x='3.5' y='13.96' width='17' height='3.68' rx='1.84'/><path d='M10.39 6.74v3.31M13.61 6.74v3.31'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.57 13.96V12.81a6.43 6.43 0 0 1 12.86 0v1.15z'/><rect x='3.5' y='13.96' width='17' height='3.68' rx='1.84'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 6.74v3.31M13.61 6.74v3.31' stroke-width='1.8'/><path d='M5.11 13.96h13.78' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 13.96V12.81a6.43 6.43 0 0 1 12.86 0v1.15z'/><rect x='3.5' y='13.96' width='17' height='3.68' rx='1.84'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.57 13.96V12.81a6.43 6.43 0 0 1 12.86 0v1.15z'/><rect x='3.5' y='13.96' width='17' height='3.68' rx='1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 13.96V12.81a6.43 6.43 0 0 1 12.86 0v1.15'/><rect x='3.5' y='13.96' width='17' height='3.68' rx='1.84'/><path d='M10.39 6.74v3.31M13.61 6.74v3.31'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
