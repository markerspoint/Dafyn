<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.71' cy='9.57' r='6.07'/><path d='M4.64 9.57h12.14'/><ellipse cx='10.71' cy='9.57' rx='2.43' ry='6.07'/><path d='M10.71 15.64v3.4M7.31 20.5h6.8M17.27 4.71a8.26 8.26 0 0 1 -11.66 11.66'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='10.71' cy='9.57' r='6.07'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.64 9.57h12.14'/><ellipse cx='10.71' cy='9.57' rx='2.43' ry='6.07'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.71' cy='9.57' r='6.07'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.71 15.64v3.4M7.31 20.5h6.8M17.27 4.71a8.26 8.26 0 0 1 -11.66 11.66'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.71' cy='9.57' r='6.07'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.71' cy='9.57' r='6.07'/><path d='M4.64 9.57h12.14'/><ellipse cx='10.71' cy='9.57' rx='2.43' ry='6.07'/><path d='M10.71 15.64v3.4M7.31 20.5h6.8M17.27 4.71a8.26 8.26 0 0 1 -11.66 11.66'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
