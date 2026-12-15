<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 4.5v5.6c0 .65.25 1.3.75 1.75l8.4 8.4a2 2 0 0 0 2.8 0l5.6-5.6a2 2 0 0 0 0-2.8l-8.4-8.4a2.5 2.5 0 0 0-1.75-.75H4.5A1.25 1.25 0 0 0 3.25 4.5z'/><path d='M10.75 15.75l5-5.5'/><circle cx='10.75' cy='11' r='0.4'/><circle cx='15.75' cy='15.5' r='0.4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 15.75l5-5.5' stroke-width='1.8'/><circle cx='10.75' cy='11' r='1.4' fill='black' stroke='none'/><circle cx='15.75' cy='15.5' r='1.4' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 4.5v5.6c0 .65.25 1.3.75 1.75l8.4 8.4a2 2 0 0 0 2.8 0l5.6-5.6a2 2 0 0 0 0-2.8l-8.4-8.4a2.5 2.5 0 0 0-1.75-.75H4.5A1.25 1.25 0 0 0 3.25 4.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 4.5v5.6c0 .65.25 1.3.75 1.75l8.4 8.4a2 2 0 0 0 2.8 0l5.6-5.6a2 2 0 0 0 0-2.8l-8.4-8.4a2.5 2.5 0 0 0-1.75-.75H4.5A1.25 1.25 0 0 0 3.25 4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 4.5v5.6c0 .65.25 1.3.75 1.75l8.4 8.4a2 2 0 0 0 2.8 0l5.6-5.6a2 2 0 0 0 0-2.8l-8.4-8.4a2.5 2.5 0 0 0-1.75-.75H4.5A1.25 1.25 0 0 0 3.25 4.5z'/><path d='M10.75 15.75l5-5.5'/><circle cx='10.75' cy='11' r='0.4'/><circle cx='15.75' cy='15.5' r='0.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
