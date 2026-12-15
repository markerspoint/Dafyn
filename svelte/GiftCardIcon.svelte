<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.74' width='17' height='12.53' rx='3.13'/><path d='M9.32 5.74v12.53M3.5 11.55h17'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.32 11.55c-0.81 -2.15 -2.95 -3.04 -3.49 -1.79-0.45 1.16 1.25 1.79 3.49 1.79 0.81 -2.15 2.95 -3.04 3.49 -1.79 0.45 1.16 -1.25 1.79 -3.49 1.79'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='5.74' width='17' height='12.53' rx='3.13'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.32 5.74v12.53M3.5 11.55h17'/><path d='M9.32 11.55c-0.81 -2.15 -2.95 -3.04 -3.49 -1.79-0.45 1.16 1.25 1.79 3.49 1.79 0.81 -2.15 2.95 -3.04 3.49 -1.79 0.45 1.16 -1.25 1.79 -3.49 1.79'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.74' width='17' height='12.53' rx='3.13'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5.74' width='17' height='12.53' rx='3.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.74' width='17' height='12.53' rx='3.13'/><path d='M9.32 5.74v12.53M3.5 11.55h17'/><path d='M9.32 11.55c-0.81 -2.15 -2.95 -3.04 -3.49 -1.79-0.45 1.16 1.25 1.79 3.49 1.79 0.81 -2.15 2.95 -3.04 3.49 -1.79 0.45 1.16 -1.25 1.79 -3.49 1.79'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
