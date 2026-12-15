<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.26' y='5.33' width='9.47' height='13.35' rx='2.58'/><path d='M4.25 8.12v7.75M19.75 8.12v7.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M11.28 10.02L13.58 11.61Q14.15 12 13.58 12.39L11.28 13.98Q10.71 14.37 10.71 13.68L10.71 10.32Q10.71 9.63 11.28 10.02z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='7.26' y='5.33' width='9.47' height='13.35' rx='2.58'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.28 10.02L13.58 11.61Q14.15 12 13.58 12.39L11.28 13.98Q10.71 14.37 10.71 13.68L10.71 10.32Q10.71 9.63 11.28 10.02z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.26' y='5.33' width='9.47' height='13.35' rx='2.58'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 8.12v7.75M19.75 8.12v7.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.26' y='5.33' width='9.47' height='13.35' rx='2.58'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.26' y='5.33' width='9.47' height='13.35' rx='2.58'/><path d='M4.25 8.12v7.75M19.75 8.12v7.75'/><path d='M11.28 10.02L13.58 11.61Q14.15 12 13.58 12.39L11.28 13.98Q10.71 14.37 10.71 13.68L10.71 10.32Q10.71 9.63 11.28 10.02z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
