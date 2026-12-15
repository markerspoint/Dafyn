<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 8.75h7.5a1.5 1.5 0 0 1 1.44 1.9l-1.44 5.1-.5 1.5H8.75l-.5-1.5-1.44-5.1a1.5 1.5 0 0 1 1.44-1.9z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/><path d='M12 2.75v6M9.75 4.75h4.5'/><path d='M8.75 13h6.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 17.25h9' stroke-width='1.5'/><path d='M8.75 13h6.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 8.75h7.5a1.5 1.5 0 0 1 1.44 1.9l-1.44 5.1-.5 1.5H8.75l-.5-1.5-1.44-5.1a1.5 1.5 0 0 1 1.44-1.9z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75v6M9.75 4.75h4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.25 8.75h7.5a1.5 1.5 0 0 1 1.44 1.9l-1.44 5.1-.5 1.5H8.75l-.5-1.5-1.44-5.1a1.5 1.5 0 0 1 1.44-1.9z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 8.75h7.5a1.5 1.5 0 0 1 1.44 1.9l-1.44 5.1-.5 1.5H8.75l-.5-1.5-1.44-5.1a1.5 1.5 0 0 1 1.44-1.9z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/><path d='M12 2.75v6M9.75 4.75h4.5'/><path d='M8.75 13h6.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
