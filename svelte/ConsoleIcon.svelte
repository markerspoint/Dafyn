<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='3' width='7.25' height='18' rx='2.5'/><path d='M15 12.5h3a2.75 2.75 0 0 1 2.7 2.2l.4 2.1a1.6 1.6 0 0 1-2.8 1.3l-.8-.85h-2l-.8.85a1.6 1.6 0 0 1-2.8-1.3l.4-2.1A2.75 2.75 0 0 1 15 12.5z' transform='translate(0 1.5)'/><path d='M5.25 7h2.25M5.25 10.25h2.25'/><circle cx='6.4' cy='17' r='1.1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 7h2.25M5.25 10.25h2.25'/><circle cx='6.4' cy='17' r='1.3' fill='black' stroke='none'/><path d='M13.5 16.5h1.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='3' width='7.25' height='18' rx='2.5'/><path d='M15 12.5h3a2.75 2.75 0 0 1 2.7 2.2l.4 2.1a1.6 1.6 0 0 1-2.8 1.3l-.8-.85h-2l-.8.85a1.6 1.6 0 0 1-2.8-1.3l.4-2.1A2.75 2.75 0 0 1 15 12.5z' transform='translate(0 1.5)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='3' width='7.25' height='18' rx='2.5'/><path d='M15 12.5h3a2.75 2.75 0 0 1 2.7 2.2l.4 2.1a1.6 1.6 0 0 1-2.8 1.3l-.8-.85h-2l-.8.85a1.6 1.6 0 0 1-2.8-1.3l.4-2.1A2.75 2.75 0 0 1 15 12.5z' transform='translate(0 1.5)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='3' width='7.25' height='18' rx='2.5'/><path d='M15 12.5h3a2.75 2.75 0 0 1 2.7 2.2l.4 2.1a1.6 1.6 0 0 1-2.8 1.3l-.8-.85h-2l-.8.85a1.6 1.6 0 0 1-2.8-1.3l.4-2.1A2.75 2.75 0 0 1 15 12.5z' transform='translate(0 1.5)'/><path d='M5.25 7h2.25M5.25 10.25h2.25'/><circle cx='6.4' cy='17' r='1.1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
