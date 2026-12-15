<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3c2.5 1.6 3.9 3.7 3.9 5.6a3.6 3.6 0 0 1-.45 1.65h-6.9a3.6 3.6 0 0 1-.45-1.65C8.1 6.7 9.5 4.6 12 3z'/><rect x='8.5' y='10.25' width='7' height='2' rx='1'/><path d='M10.25 12.25l-1 5M13.75 12.25l1 5'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/><path d='M13 5.75 11.25 8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 17.25h9' stroke-width='1.5'/><path d='M13 5.75 11.25 8' stroke-width='1.5'/><path d='M9.5 10.25h5' stroke-width='1.3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3c2.5 1.6 3.9 3.7 3.9 5.6a3.6 3.6 0 0 1-.45 1.65h-6.9a3.6 3.6 0 0 1-.45-1.65C8.1 6.7 9.5 4.6 12 3z'/><rect x='8.5' y='10.25' width='7' height='2' rx='1'/><path d='M10.25 12.25h3.5l1 5h-5.5z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3c2.5 1.6 3.9 3.7 3.9 5.6a3.6 3.6 0 0 1-.45 1.65h-6.9a3.6 3.6 0 0 1-.45-1.65C8.1 6.7 9.5 4.6 12 3z'/><rect x='8.5' y='10.25' width='7' height='2' rx='1'/><path d='M10.25 12.25h3.5l1 5h-5.5z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3c2.5 1.6 3.9 3.7 3.9 5.6a3.6 3.6 0 0 1-.45 1.65h-6.9a3.6 3.6 0 0 1-.45-1.65C8.1 6.7 9.5 4.6 12 3z'/><rect x='8.5' y='10.25' width='7' height='2' rx='1'/><path d='M10.25 12.25l-1 5M13.75 12.25l1 5'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/><path d='M13 5.75 11.25 8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
