<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 12 12)' d='M13.4 2.2A4.6 4.6 0 0 1 14 11V19a2 2 0 0 1-4 0V11a4.6 4.6 0 0 1 .6-8.8V5.6c0 .6.5 1.1 1.1 1.1h.6c.6 0 1.1-.5 1.1-1.1z'/><circle cx='12' cy='18' r='.9' transform='rotate(45 12 12)' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='18' r='1.2' transform='rotate(45 12 12)' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 12 12)' d='M13.4 2.2A4.6 4.6 0 0 1 14 11V19a2 2 0 0 1-4 0V11a4.6 4.6 0 0 1 .6-8.8V5.6c0 .6.5 1.1 1.1 1.1h.6c.6 0 1.1-.5 1.1-1.1z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path transform='rotate(45 12 12)' d='M13.4 2.2A4.6 4.6 0 0 1 14 11V19a2 2 0 0 1-4 0V11a4.6 4.6 0 0 1 .6-8.8V5.6c0 .6.5 1.1 1.1 1.1h.6c.6 0 1.1-.5 1.1-1.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 12 12)' d='M13.4 2.2A4.6 4.6 0 0 1 14 11V19a2 2 0 0 1-4 0V11a4.6 4.6 0 0 1 .6-8.8V5.6c0 .6.5 1.1 1.1 1.1h.6c.6 0 1.1-.5 1.1-1.1z'/><circle cx='12' cy='18' r='.9' transform='rotate(45 12 12)' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
