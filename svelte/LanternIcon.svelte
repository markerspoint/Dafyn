<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12' rx='8' ry='6'/><rect x='8.75' y='3.5' width='6.5' height='2.5' rx='1'/><rect x='8.75' y='18' width='6.5' height='2.5' rx='1'/><ellipse cx='12' cy='12' rx='3.5' ry='6'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><ellipse cx='12' cy='12' rx='8' ry='6'/><rect x='8.75' y='3.5' width='6.5' height='2.5' rx='1'/><rect x='8.75' y='18' width='6.5' height='2.5' rx='1'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12' rx='3.5' ry='5.5' stroke-width='1.6'/><path d='M8.75 6h6.5M8.75 18h6.5' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12' rx='8' ry='6'/><rect x='8.75' y='3.5' width='6.5' height='2.5' rx='1'/><rect x='8.75' y='18' width='6.5' height='2.5' rx='1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='12' cy='12' rx='8' ry='6'/><rect x='8.75' y='3.5' width='6.5' height='2.5' rx='1'/><rect x='8.75' y='18' width='6.5' height='2.5' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12' rx='8' ry='6'/><rect x='8.75' y='3.5' width='6.5' height='2.5' rx='1'/><rect x='8.75' y='18' width='6.5' height='2.5' rx='1'/><ellipse cx='12' cy='12' rx='3.5' ry='6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
