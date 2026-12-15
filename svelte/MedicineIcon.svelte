<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3' width='15' height='18' rx='4.5'/><rect x='7.75' y='6.5' width='3.5' height='4.5' rx='1.75' fill='currentColor' stroke='none'/><rect x='12.75' y='6.5' width='3.5' height='4.5' rx='1.75' fill='currentColor' stroke='none'/><rect x='7.75' y='13' width='3.5' height='4.5' rx='1.75' fill='currentColor' stroke='none'/><rect x='12.75' y='13' width='3.5' height='4.5' rx='1.75' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.75' y='6.5' width='3.5' height='4.5' rx='1.75' fill='black' stroke='none'/><rect x='12.75' y='6.5' width='3.5' height='4.5' rx='1.75' fill='black' stroke='none'/><rect x='7.75' y='13' width='3.5' height='4.5' rx='1.75' fill='black' stroke='none'/><rect x='12.75' y='13' width='3.5' height='4.5' rx='1.75' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3' width='15' height='18' rx='4.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.5' y='3' width='15' height='18' rx='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3' width='15' height='18' rx='4.5'/><rect x='7.75' y='6.5' width='3.5' height='4.5' rx='1.75' fill='currentColor' stroke='none'/><rect x='12.75' y='6.5' width='3.5' height='4.5' rx='1.75' fill='currentColor' stroke='none'/><rect x='7.75' y='13' width='3.5' height='4.5' rx='1.75' fill='currentColor' stroke='none'/><rect x='12.75' y='13' width='3.5' height='4.5' rx='1.75' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
