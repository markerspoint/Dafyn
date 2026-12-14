<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.2 10.6a.85.85 0 0 1 1.6 0l3.45 9.05a.65.65 0 0 1-.6.85h-7.3a.65.65 0 0 1-.6-.85z'/><circle cx='12' cy='7' r='1.6'/><path d='M8.75 3.75a4.6 4.6 0 0 0 0 6.5M15.25 3.75a4.6 4.6 0 0 1 0 6.5M5.9 2.75a8 8 0 0 0 0 8.5M18.1 2.75a8 8 0 0 1 0 8.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.2 10.6a.85.85 0 0 1 1.6 0l3.45 9.05a.65.65 0 0 1-.6.85h-7.3a.65.65 0 0 1-.6-.85z'/><circle cx='12' cy='7' r='1.6'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3.75a4.6 4.6 0 0 0 0 6.5M15.25 3.75a4.6 4.6 0 0 1 0 6.5M5.9 2.75a8 8 0 0 0 0 8.5M18.1 2.75a8 8 0 0 1 0 8.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M11.2 10.6a.85.85 0 0 1 1.6 0l3.45 9.05a.65.65 0 0 1-.6.85h-7.3a.65.65 0 0 1-.6-.85z'/><circle cx='12' cy='7' r='1.6'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.2 10.6a.85.85 0 0 1 1.6 0l3.45 9.05a.65.65 0 0 1-.6.85h-7.3a.65.65 0 0 1-.6-.85z'/><circle cx='12' cy='7' r='1.6'/><path d='M8.75 3.75a4.6 4.6 0 0 0 0 6.5M15.25 3.75a4.6 4.6 0 0 1 0 6.5M5.9 2.75a8 8 0 0 0 0 8.5M18.1 2.75a8 8 0 0 1 0 8.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
