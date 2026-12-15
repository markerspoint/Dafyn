<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.93' cy='7.87' r='3.54'/><path d='M3.5 19.68a5.43 5.43 0 0 1 10.86 0z'/><path d='M15.31 7.64a2.6 2.6 0 1 1 3.78 2.31c-0.85 0.42 -1.42 1.04 -1.42 1.94v0.71'/><circle cx='17.67' cy='16.37' r='1.04' fill='currentColor' stroke='none'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.93' cy='7.87' r='3.54'/><path d='M3.5 19.68a5.43 5.43 0 0 1 10.86 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.31 7.64a2.6 2.6 0 1 1 3.78 2.31c-0.85 0.42 -1.42 1.04 -1.42 1.94v0.71' stroke-width='1.5'/><circle cx='17.67' cy='16.37' r='1.04' fill='currentColor' stroke='none' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8.93' cy='7.87' r='3.54'/><path d='M3.5 19.68a5.43 5.43 0 0 1 10.86 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.93' cy='7.87' r='3.54'/><path d='M3.5 19.68a5.43 5.43 0 0 1 10.86 0z'/><path d='M15.31 7.64a2.6 2.6 0 1 1 3.78 2.31c-0.85 0.42 -1.42 1.04 -1.42 1.94v0.71'/><circle cx='17.67' cy='16.37' r='1.04' fill='currentColor' stroke='none'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.93' cy='7.87' r='3.54'/><path d='M3.5 19.68a5.43 5.43 0 0 1 10.86 0z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.31 7.64a2.6 2.6 0 1 1 3.78 2.31c-0.85 0.42 -1.42 1.04 -1.42 1.94v0.71' stroke-width='1.5'/><circle cx='17.67' cy='16.37' r='1.04' fill='#3b82f6' stroke='none' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
