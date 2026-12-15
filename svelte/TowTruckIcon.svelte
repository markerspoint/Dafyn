<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 15V9a2 2 0 0 1 2-2h3.6a2 2 0 0 1 1.65.85l3.1 4.4.6.25a2 2 0 0 1 1.3 1.9V15a2 2 0 0 1-2 2H19M9.5 13H4a1.5 1.5 0 0 0-1.5 1.5v1A1.5 1.5 0 0 0 4 17h.5M8.5 17h6.5'/><circle cx='6.5' cy='17' r='2'/><circle cx='17' cy='17' r='2'/><path d='M9.5 8.75 4 4.25v5a1.25 1.25 0 0 0 2.5 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.5' cy='17' r='2' stroke-width='5' fill='black'/><circle cx='17' cy='17' r='2' stroke-width='5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 17V9a2 2 0 0 1 2-2h3.6a2 2 0 0 1 1.65.85l3.1 4.4.6.25a2 2 0 0 1 1.3 1.9V15a2 2 0 0 1-2 2z'/><rect x='2.5' y='13' width='7' height='4' rx='1.5'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.5' cy='17' r='2'/><circle cx='17' cy='17' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 8.75 4 4.25v5a1.25 1.25 0 0 0 2.5 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.5 17V9a2 2 0 0 1 2-2h3.6a2 2 0 0 1 1.65.85l3.1 4.4.6.25a2 2 0 0 1 1.3 1.9V15a2 2 0 0 1-2 2z'/><rect x='2.5' y='13' width='7' height='4' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 15V9a2 2 0 0 1 2-2h3.6a2 2 0 0 1 1.65.85l3.1 4.4.6.25a2 2 0 0 1 1.3 1.9V15a2 2 0 0 1-2 2H19M9.5 13H4a1.5 1.5 0 0 0-1.5 1.5v1A1.5 1.5 0 0 0 4 17h.5M8.5 17h6.5'/><circle cx='6.5' cy='17' r='2'/><circle cx='17' cy='17' r='2'/><path d='M9.5 8.75 4 4.25v5a1.25 1.25 0 0 0 2.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
