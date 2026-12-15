<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4.75' width='18.5' height='14.5' rx='3.75'/><rect x='6' y='8' width='8.5' height='8' rx='2'/><circle cx='17.75' cy='9.25' r='.6' fill='currentColor' stroke='none'/><circle cx='17.75' cy='12.25' r='.6' fill='currentColor' stroke='none'/><path d='M17.75 15.25h0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6' y='8' width='8.5' height='8' rx='2' stroke-width='1.6'/><circle cx='17.75' cy='9.25' r='1.1' fill='black' stroke='none'/><circle cx='17.75' cy='12.25' r='1.1' fill='black' stroke='none'/><circle cx='17.75' cy='15.25' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4.75' width='18.5' height='14.5' rx='3.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='4.75' width='18.5' height='14.5' rx='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='4.75' width='18.5' height='14.5' rx='3.75'/><rect x='6' y='8' width='8.5' height='8' rx='2'/><circle cx='17.75' cy='9.25' r='.6' fill='currentColor' stroke='none'/><circle cx='17.75' cy='12.25' r='.6' fill='currentColor' stroke='none'/><path d='M17.75 15.25h0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
