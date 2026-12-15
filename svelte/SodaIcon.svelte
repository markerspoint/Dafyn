<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 4.5h14l-1.5 14.25a2 2 0 0 1-2 1.75h-7a2 2 0 0 1-2-1.75z'/><path d='M13.5 4.5 15.25 2h3'/><path d='M5.6 9.5h12.8'/><circle cx='10' cy='14' r='.6' fill='currentColor' stroke='none'/><circle cx='13.5' cy='16.25' r='.6' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 9.5h16' stroke-width='1.6'/><circle cx='10' cy='14' r='1.2' fill='black' stroke='none'/><circle cx='13.5' cy='16.25' r='1.2' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 4.5h14l-1.5 14.25a2 2 0 0 1-2 1.75h-7a2 2 0 0 1-2-1.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 4.5 15.25 2h3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 4.5h14l-1.5 14.25a2 2 0 0 1-2 1.75h-7a2 2 0 0 1-2-1.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 4.5h14l-1.5 14.25a2 2 0 0 1-2 1.75h-7a2 2 0 0 1-2-1.75z'/><path d='M13.5 4.5 15.25 2h3'/><path d='M5.6 9.5h12.8'/><circle cx='10' cy='14' r='.6' fill='currentColor' stroke='none'/><circle cx='13.5' cy='16.25' r='.6' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
