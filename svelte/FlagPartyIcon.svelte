<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.19 4.21L18.09 8.32a0.94 0.94 0 0 1 0 1.79L6.19 14.12z'/><path d='M5.25 3.5v17'/><circle cx='9.97' cy='9.17' r='0.94' fill='currentColor' stroke='none'/><circle cx='14.22' cy='16.72' r='0.94' fill='currentColor' stroke='none'/><circle cx='18.47' cy='14.36' r='0.94' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.97' cy='9.17' r='1.23' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.19 4.21L18.09 8.32a0.94 0.94 0 0 1 0 1.79L6.19 14.12z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 3.5v17'/><circle cx='14.22' cy='16.72' r='0.94' fill='currentColor' stroke='none'/><circle cx='18.47' cy='14.36' r='0.94' fill='currentColor' stroke='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.19 4.21L18.09 8.32a0.94 0.94 0 0 1 0 1.79L6.19 14.12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.19 4.21L18.09 8.32a0.94 0.94 0 0 1 0 1.79L6.19 14.12z'/><path d='M5.25 3.5v17'/><circle cx='9.97' cy='9.17' r='0.94' fill='currentColor' stroke='none'/><circle cx='14.22' cy='16.72' r='0.94' fill='currentColor' stroke='none'/><circle cx='18.47' cy='14.36' r='0.94' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
