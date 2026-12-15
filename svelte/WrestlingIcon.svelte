<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.6 9H5a2.5 2.5 0 0 0-2.5 2.5v1A2.5 2.5 0 0 0 5 15h1.6M17.4 9H19a2.5 2.5 0 0 1 2.5 2.5v1A2.5 2.5 0 0 1 19 15h-1.6'/><ellipse cx='12' cy='12' rx='5.75' ry='7'/><path d='M12.00 9.25 12.76 11.20 14.85 11.32 13.24 12.65 13.76 14.68 12.00 13.55 10.24 14.68 10.76 12.65 9.15 11.32 11.24 11.20z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12' rx='5.75' ry='7' stroke-width='1.5'/><path d='M12.00 9.25 12.76 11.20 14.85 11.32 13.24 12.65 13.76 14.68 12.00 13.55 10.24 14.68 10.76 12.65 9.15 11.32 11.24 11.20z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='9' width='19' height='6' rx='2.5'/><ellipse cx='12' cy='12' rx='5.75' ry='7'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='9' width='19' height='6' rx='2.5'/><ellipse cx='12' cy='12' rx='5.75' ry='7'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.6 9H5a2.5 2.5 0 0 0-2.5 2.5v1A2.5 2.5 0 0 0 5 15h1.6M17.4 9H19a2.5 2.5 0 0 1 2.5 2.5v1A2.5 2.5 0 0 1 19 15h-1.6'/><ellipse cx='12' cy='12' rx='5.75' ry='7'/><path d='M12.00 9.25 12.76 11.20 14.85 11.32 13.24 12.65 13.76 14.68 12.00 13.55 10.24 14.68 10.76 12.65 9.15 11.32 11.24 11.20z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
