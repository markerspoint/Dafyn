<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 3.5v17M20 3.5v17M4 10h16M4 17.5h16'/><rect x='6.75' y='5' width='4.5' height='5' rx='1.25'/><rect x='13' y='6.5' width='4' height='3.5' rx='1.25'/><rect x='7.5' y='13.25' width='9' height='4.25' rx='1.25'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='6.75' y='5' width='4.5' height='5' rx='1.25'/><rect x='13' y='6.5' width='4' height='3.5' rx='1.25'/><rect x='7.5' y='13.25' width='9' height='4.25' rx='1.25'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13.25v2' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.75' y='5' width='4.5' height='5' rx='1.25'/><rect x='13' y='6.5' width='4' height='3.5' rx='1.25'/><rect x='7.5' y='13.25' width='9' height='4.25' rx='1.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 3.5v17M20 3.5v17M4 10h16M4 17.5h16'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.75' y='5' width='4.5' height='5' rx='1.25'/><rect x='13' y='6.5' width='4' height='3.5' rx='1.25'/><rect x='7.5' y='13.25' width='9' height='4.25' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 3.5v17M20 3.5v17M4 10h16M4 17.5h16'/><rect x='6.75' y='5' width='4.5' height='5' rx='1.25'/><rect x='13' y='6.5' width='4' height='3.5' rx='1.25'/><rect x='7.5' y='13.25' width='9' height='4.25' rx='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
