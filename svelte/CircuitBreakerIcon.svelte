<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='2.75' width='13' height='18.5' rx='3.5'/><rect x='8.5' y='9' width='7' height='6' rx='1.75'/><rect x='12.5' y='10.25' width='1.5' height='3.5' rx='.5' fill='currentColor'/><circle cx='12' cy='5.75' r='.5' fill='currentColor'/><circle cx='12' cy='18.25' r='.5' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='9' width='7' height='6' rx='1.75' fill='black'/><circle cx='12' cy='5.75' r='1.1' fill='black' stroke='none'/><circle cx='12' cy='18.25' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='2.75' width='13' height='18.5' rx='3.5'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='12' y='10.5' width='2' height='3' rx='.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.5' y='2.75' width='13' height='18.5' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='2.75' width='13' height='18.5' rx='3.5'/><rect x='8.5' y='9' width='7' height='6' rx='1.75'/><rect x='12.5' y='10.25' width='1.5' height='3.5' rx='.5' fill='currentColor'/><circle cx='12' cy='5.75' r='.5' fill='currentColor'/><circle cx='12' cy='18.25' r='.5' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
