<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='3.5' width='18.5' height='17' rx='3.5'/><path d='M2.75 12h18.5M9 3.5v17M15 3.5v17'/><path d='M10.75 8.5h2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.25' y='6' width='2.75' height='4.5' rx='0.75' fill='black' stroke-width='1.5'/><rect x='16' y='6' width='2.75' height='4.5' rx='0.75' fill='black' stroke-width='1.5'/><rect x='5.25' y='14' width='2.75' height='4' rx='0.75' fill='black' stroke-width='1.5'/><rect x='10.75' y='14' width='2.5' height='4' rx='0.75' fill='black' stroke-width='1.5'/><rect x='16' y='14' width='2.75' height='4' rx='0.75' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='3.5' width='18.5' height='17' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='3.5' width='18.5' height='17' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='3.5' width='18.5' height='17' rx='3.5'/><path d='M2.75 12h18.5M9 3.5v17M15 3.5v17'/><path d='M10.75 8.5h2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
