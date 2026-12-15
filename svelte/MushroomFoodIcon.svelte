<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.53a8.5 7.56 0 0 1 17 0 1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 11.53z'/><path d='M9.4 12.95h5.19l0.47 4.25a2.6 2.6 0 0 1 -2.6 2.83h-0.94a2.6 2.6 0 0 1 -2.6 -2.83z'/><circle cx='8.93' cy='8.7' r='1.89' fill='currentColor' stroke='none'/><circle cx='14.6' cy='7.52' r='1.65' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.56 12.95h18.89' stroke-width='1.5'/><circle cx='8.93' cy='8.7' r='1.42' fill='black' stroke-width='1.5'/><circle cx='14.6' cy='7.52' r='1.18' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.53a8.5 7.56 0 0 1 17 0 1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 11.53z'/><path d='M9.4 12.95h5.19l0.47 4.25a2.6 2.6 0 0 1 -2.6 2.83h-0.94a2.6 2.6 0 0 1 -2.6 -2.83z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 11.53a8.5 7.56 0 0 1 17 0 1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 11.53z'/><path d='M9.4 12.95h5.19l0.47 4.25a2.6 2.6 0 0 1 -2.6 2.83h-0.94a2.6 2.6 0 0 1 -2.6 -2.83z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.53a8.5 7.56 0 0 1 17 0 1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 11.53z'/><path d='M9.4 12.95h5.19l0.47 4.25a2.6 2.6 0 0 1 -2.6 2.83h-0.94a2.6 2.6 0 0 1 -2.6 -2.83z'/><circle cx='8.93' cy='8.7' r='1.89' fill='currentColor' stroke='none'/><circle cx='14.6' cy='7.52' r='1.65' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
