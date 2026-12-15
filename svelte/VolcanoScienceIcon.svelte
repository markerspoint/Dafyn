<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.64 20.5 8.66 11.96a1.39 1.39 0 0 1 1.21 -0.74h4.27a1.39 1.39 0 0 1 1.21 0.74L20.36 20.5z'/><path d='M8.52 8.66h6.97a1.63 1.63 0 0 0 0.23 -3.25 2.55 2.55 0 0 0 -4.64 -0.7 2.09 2.09 0 0 0 -2.55 3.95z'/><path d='M12 11.68v3.25'/><ellipse cx='12' cy='17.49' rx='2.32' ry='1.16'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.75v4.18' stroke-width='1.6'/><ellipse cx='12' cy='17.49' rx='2.32' ry='1.16' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.64 20.5 8.66 11.96a1.39 1.39 0 0 1 1.21 -0.74h4.27a1.39 1.39 0 0 1 1.21 0.74L20.36 20.5z'/><path d='M8.52 8.66h6.97a1.63 1.63 0 0 0 0.23 -3.25 2.55 2.55 0 0 0 -4.64 -0.7 2.09 2.09 0 0 0 -2.55 3.95z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.64 20.5 8.66 11.96a1.39 1.39 0 0 1 1.21 -0.74h4.27a1.39 1.39 0 0 1 1.21 0.74L20.36 20.5z'/><path d='M8.52 8.66h6.97a1.63 1.63 0 0 0 0.23 -3.25 2.55 2.55 0 0 0 -4.64 -0.7 2.09 2.09 0 0 0 -2.55 3.95z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.64 20.5 8.66 11.96a1.39 1.39 0 0 1 1.21 -0.74h4.27a1.39 1.39 0 0 1 1.21 0.74L20.36 20.5z'/><path d='M8.52 8.66h6.97a1.63 1.63 0 0 0 0.23 -3.25 2.55 2.55 0 0 0 -4.64 -0.7 2.09 2.09 0 0 0 -2.55 3.95z'/><path d='M12 11.68v3.25'/><ellipse cx='12' cy='17.49' rx='2.32' ry='1.16'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
