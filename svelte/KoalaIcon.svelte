<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12.89' rx='5.37' ry='5.82'/><path d='M6.75 11.08A2.91 2.91 0 1 1 9.31 8.04'/><path d='M14.69 8.04A2.91 2.91 0 1 1 17.25 11.08'/><ellipse cx='12' cy='13.79' rx='1.12' ry='1.57' fill='currentColor'/><path d='M9.31 11.55v0.01M14.69 11.55v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 11.08A5.55 5.55 0 0 0 9.31 8.04' stroke-width='1.5'/><path d='M14.69 8.04A5.55 5.55 0 0 0 17.25 11.08' stroke-width='1.5'/><ellipse cx='12' cy='13.79' rx='2.01' ry='2.46' fill='black' stroke='none'/><path d='M9.31 11.55v0.01M14.69 11.55v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12.89' rx='5.37' ry='5.82'/><circle cx='6.41' cy='8.19' r='2.91'/><circle cx='17.59' cy='8.19' r='2.91'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='12' cy='12.89' rx='5.37' ry='5.82'/><circle cx='6.41' cy='8.19' r='2.91'/><circle cx='17.59' cy='8.19' r='2.91'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12.89' rx='5.37' ry='5.82'/><path d='M6.75 11.08A2.91 2.91 0 1 1 9.31 8.04'/><path d='M14.69 8.04A2.91 2.91 0 1 1 17.25 11.08'/><ellipse cx='12' cy='13.79' rx='1.12' ry='1.57' fill='currentColor'/><path d='M9.31 11.55v0.01M14.69 11.55v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
