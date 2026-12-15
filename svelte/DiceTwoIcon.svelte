<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 7.75V6.5a3 3 0 0 0-3-3h-4a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1.25'/><rect x='10.5' y='10.5' width='10' height='10' rx='3'/><circle cx='6.75' cy='6.75' r='1.15' fill='currentColor' stroke='none'/><circle cx='13.25' cy='13.25' r='1.15' fill='currentColor' stroke='none'/><circle cx='17.75' cy='17.75' r='1.15' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='6.75' r='1.35' fill='black' stroke='none'/><circle cx='13.25' cy='13.25' r='1.35' fill='black' stroke='none'/><circle cx='17.75' cy='17.75' r='1.35' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 7.75V6.5a3 3 0 0 0-3-3h-4a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1.25V10.75a3 3 0 0 1 3-3z'/><rect x='10.5' y='10.5' width='10' height='10' rx='3'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.5 7.75V6.5a3 3 0 0 0-3-3h-4a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1.25V10.75a3 3 0 0 1 3-3z'/><rect x='10.5' y='10.5' width='10' height='10' rx='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 7.75V6.5a3 3 0 0 0-3-3h-4a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1.25'/><rect x='10.5' y='10.5' width='10' height='10' rx='3'/><circle cx='6.75' cy='6.75' r='1.15' fill='currentColor' stroke='none'/><circle cx='13.25' cy='13.25' r='1.15' fill='currentColor' stroke='none'/><circle cx='17.75' cy='17.75' r='1.15' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
