<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4' width='18.5' height='16.5' rx='4.5'/><path d='M2.75 11.5c3-1.25 6-1.75 9.25-1.75s6.25.5 9.25 1.75'/><path d='M7 20.5l3-10.5M12 20.5V9.75M17 20.5l-3-10.5'/><circle cx='16.25' cy='7' r='1.1' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 11.5c3-1.25 6-1.75 9.25-1.75s6.25.5 9.25 1.75'/><path d='M7 20.5l3-10.5M12 20.5V9.75M17 20.5l-3-10.5'/><circle cx='16.25' cy='7' r='1.5' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4' width='18.5' height='16.5' rx='4.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='4' width='18.5' height='16.5' rx='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4' width='18.5' height='16.5' rx='4.5'/><path d='M2.75 11.5c3-1.25 6-1.75 9.25-1.75s6.25.5 9.25 1.75'/><path d='M7 20.5l3-10.5M12 20.5V9.75M17 20.5l-3-10.5'/><circle cx='16.25' cy='7' r='1.1' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
