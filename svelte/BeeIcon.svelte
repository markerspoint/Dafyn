<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='10.75' cy='15.12' rx='7' ry='4.5'/><ellipse cx='9' cy='7.37' rx='2.25' ry='3'/><ellipse cx='13.5' cy='7.37' rx='2.25' ry='3'/><path d='M9.25 10.87v8.5M13 10.87v8.5'/><path d='M17.75 15.12h2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M6.25 14.37v0.01'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><ellipse cx='10.75' cy='15.12' rx='7' ry='4.5'/><ellipse cx='9' cy='7.37' rx='2.25' ry='3'/><ellipse cx='13.5' cy='7.37' rx='2.25' ry='3'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 10.87v8.5M13 10.87v8.5'/><path d='M6.25 14.37v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='10.75' cy='15.12' rx='7' ry='4.5'/><ellipse cx='9' cy='7.37' rx='2.25' ry='3'/><ellipse cx='13.5' cy='7.37' rx='2.25' ry='3'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.75 15.12h2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='10.75' cy='15.12' rx='7' ry='4.5'/><ellipse cx='9' cy='7.37' rx='2.25' ry='3'/><ellipse cx='13.5' cy='7.37' rx='2.25' ry='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='10.75' cy='15.12' rx='7' ry='4.5'/><ellipse cx='9' cy='7.37' rx='2.25' ry='3'/><ellipse cx='13.5' cy='7.37' rx='2.25' ry='3'/><path d='M9.25 10.87v8.5M13 10.87v8.5'/><path d='M6.25 14.37v0.01'/><path d='M17.75 15.12h2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
