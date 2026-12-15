<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.18 4.01a0.91 0.91 0 0 1 1.64 0l7.13 11.22a8.63 8.63 0 0 1 -15.9 0z'/><path d='M5.41 15.68a7.49 7.49 0 0 0 13.17 0'/><circle cx='12' cy='8.42' r='0.55' fill='currentColor' stroke='none'/><circle cx='10.18' cy='11.6' r='0.55' fill='currentColor' stroke='none'/><circle cx='13.82' cy='11.6' r='0.55' fill='currentColor' stroke='none'/><circle cx='12' cy='14.55' r='0.55' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.41 15.68a7.49 7.49 0 0 0 13.17 0' stroke-width='1.6'/><circle cx='12' cy='8.42' r='1' fill='black' stroke='none'/><circle cx='10.18' cy='11.6' r='1' fill='black' stroke='none'/><circle cx='13.82' cy='11.6' r='1' fill='black' stroke='none'/><circle cx='12' cy='14.55' r='1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.18 4.01a0.91 0.91 0 0 1 1.64 0l7.13 11.22a8.63 8.63 0 0 1 -15.9 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.18 4.01a0.91 0.91 0 0 1 1.64 0l7.13 11.22a8.63 8.63 0 0 1 -15.9 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.18 4.01a0.91 0.91 0 0 1 1.64 0l7.13 11.22a8.63 8.63 0 0 1 -15.9 0z'/><path d='M5.41 15.68a7.49 7.49 0 0 0 13.17 0'/><circle cx='12' cy='8.42' r='0.55' fill='currentColor' stroke='none'/><circle cx='10.18' cy='11.6' r='0.55' fill='currentColor' stroke='none'/><circle cx='13.82' cy='11.6' r='0.55' fill='currentColor' stroke='none'/><circle cx='12' cy='14.55' r='0.55' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
