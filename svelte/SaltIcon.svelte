<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10.25a6 6 0 0 1 12 0v7a2.5 2.5 0 0 1 -2.5 2.5h-7A2.5 2.5 0 0 1 6 17.25z'/><path d='M6 10.25h12'/><circle cx='9.25' cy='7.75' r='0.6' fill='currentColor' stroke='none'/><circle cx='12' cy='6.75' r='0.6' fill='currentColor' stroke='none'/><circle cx='14.75' cy='7.75' r='0.6' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 10.25h14' stroke-width='1.5'/><circle cx='9.25' cy='7.75' r='0.9' fill='black' stroke='none'/><circle cx='12' cy='6.75' r='0.9' fill='black' stroke='none'/><circle cx='14.75' cy='7.75' r='0.9' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10.25a6 6 0 0 1 12 0v7a2.5 2.5 0 0 1 -2.5 2.5h-7A2.5 2.5 0 0 1 6 17.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6 10.25a6 6 0 0 1 12 0v7a2.5 2.5 0 0 1 -2.5 2.5h-7A2.5 2.5 0 0 1 6 17.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10.25a6 6 0 0 1 12 0v7a2.5 2.5 0 0 1 -2.5 2.5h-7A2.5 2.5 0 0 1 6 17.25z'/><path d='M6 10.25h12'/><circle cx='9.25' cy='7.75' r='0.6' fill='currentColor' stroke='none'/><circle cx='12' cy='6.75' r='0.6' fill='currentColor' stroke='none'/><circle cx='14.75' cy='7.75' r='0.6' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
