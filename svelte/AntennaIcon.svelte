<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.9 11.6a1.2 1.2 0 0 1 2.2 0l3.9 8.05a.6.6 0 0 1-.55.85h-8.9a.6.6 0 0 1-.55-.85z'/><circle cx='12' cy='7.4' r='1.9'/><path d='M8.5 4.25a4.75 4.75 0 0 0 0 6.25M15.5 4.25a4.75 4.75 0 0 1 0 6.25M5.6 2.75a8.5 8.5 0 0 0 0 9.25M18.4 2.75a8.5 8.5 0 0 1 0 9.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.9 11.6a1.2 1.2 0 0 1 2.2 0l3.9 8.05a.6.6 0 0 1-.55.85h-8.9a.6.6 0 0 1-.55-.85z'/><circle cx='12' cy='7.4' r='1.9'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 4.25a4.75 4.75 0 0 0 0 6.25M15.5 4.25a4.75 4.75 0 0 1 0 6.25M5.6 2.75a8.5 8.5 0 0 0 0 9.25M18.4 2.75a8.5 8.5 0 0 1 0 9.25' stroke-width='2.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.9 11.6a1.2 1.2 0 0 1 2.2 0l3.9 8.05a.6.6 0 0 1-.55.85h-8.9a.6.6 0 0 1-.55-.85z'/><circle cx='12' cy='7.4' r='1.9'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.9 11.6a1.2 1.2 0 0 1 2.2 0l3.9 8.05a.6.6 0 0 1-.55.85h-8.9a.6.6 0 0 1-.55-.85z'/><circle cx='12' cy='7.4' r='1.9'/><path d='M8.5 4.25a4.75 4.75 0 0 0 0 6.25M15.5 4.25a4.75 4.75 0 0 1 0 6.25M5.6 2.75a8.5 8.5 0 0 0 0 9.25M18.4 2.75a8.5 8.5 0 0 1 0 9.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
