<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.9 3.05a3.1 3.1 0 0 1 2.2 0l5.3 2a2.5 2.5 0 0 1 1.6 2.35V12c0 4.4-3.1 7.9-7.15 9.15a2.9 2.9 0 0 1-1.7 0C7.1 19.9 4 16.4 4 12V7.4a2.5 2.5 0 0 1 1.6-2.35z'/><circle cx='12' cy='9.75' r='2.25'/><path d='M8.25 16.5a3.75 3.75 0 0 1 7.5 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.75' r='2.25' fill='black'/><path d='M8.25 16.5a3.75 3.75 0 0 1 7.5 0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.9 3.05a3.1 3.1 0 0 1 2.2 0l5.3 2a2.5 2.5 0 0 1 1.6 2.35V12c0 4.4-3.1 7.9-7.15 9.15a2.9 2.9 0 0 1-1.7 0C7.1 19.9 4 16.4 4 12V7.4a2.5 2.5 0 0 1 1.6-2.35z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.9 3.05a3.1 3.1 0 0 1 2.2 0l5.3 2a2.5 2.5 0 0 1 1.6 2.35V12c0 4.4-3.1 7.9-7.15 9.15a2.9 2.9 0 0 1-1.7 0C7.1 19.9 4 16.4 4 12V7.4a2.5 2.5 0 0 1 1.6-2.35z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.9 3.05a3.1 3.1 0 0 1 2.2 0l5.3 2a2.5 2.5 0 0 1 1.6 2.35V12c0 4.4-3.1 7.9-7.15 9.15a2.9 2.9 0 0 1-1.7 0C7.1 19.9 4 16.4 4 12V7.4a2.5 2.5 0 0 1 1.6-2.35z'/><circle cx='12' cy='9.75' r='2.25'/><path d='M8.25 16.5a3.75 3.75 0 0 1 7.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
