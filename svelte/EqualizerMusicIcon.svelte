<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='11' width='3.5' height='9.5' rx='1.25'/><rect x='10.25' y='3.5' width='3.5' height='17' rx='1.25'/><rect x='16.75' y='7.5' width='3.5' height='13' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M5.5 16.25h.01M12 16.25h.01M18.5 16.25h.01M12 12h.01M18.5 12h.01M12 7.75h.01'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.75' y='11' width='3.5' height='9.5' rx='1.25'/><rect x='10.25' y='3.5' width='3.5' height='17' rx='1.25'/><rect x='16.75' y='7.5' width='3.5' height='13' rx='1.25'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2 16.25h20M9 12h12M9 7.75h6' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='11' width='3.5' height='9.5' rx='1.25'/><rect x='10.25' y='3.5' width='3.5' height='17' rx='1.25'/><rect x='16.75' y='7.5' width='3.5' height='13' rx='1.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.75' y='11' width='3.5' height='9.5' rx='1.25'/><rect x='10.25' y='3.5' width='3.5' height='17' rx='1.25'/><rect x='16.75' y='7.5' width='3.5' height='13' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='11' width='3.5' height='9.5' rx='1.25'/><rect x='10.25' y='3.5' width='3.5' height='17' rx='1.25'/><rect x='16.75' y='7.5' width='3.5' height='13' rx='1.25'/><path d='M5.5 16.25h.01M12 16.25h.01M18.5 16.25h.01M12 12h.01M18.5 12h.01M12 7.75h.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
