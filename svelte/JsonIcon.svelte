<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.6 3.99h-0.24A2.19 2.19 0 0 0 6.17 6.17v3.16A2.67 2.67 0 0 1 3.5 12 2.67 2.67 0 0 1 6.17 14.67V17.83a2.19 2.19 0 0 0 2.19 2.19h0.24M15.4 3.99h0.24A2.19 2.19 0 0 1 17.83 6.17v3.16A2.67 2.67 0 0 0 20.5 12 2.67 2.67 0 0 0 17.83 14.67V17.83a2.19 2.19 0 0 1 -2.19 2.19h-0.24'/><circle cx='12' cy='9.33' r='1.21' fill='currentColor'/><circle cx='12' cy='14.67' r='1.21' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.6 3.99h-0.24A2.19 2.19 0 0 0 6.17 6.17v3.16A2.67 2.67 0 0 1 3.5 12 2.67 2.67 0 0 1 6.17 14.67V17.83a2.19 2.19 0 0 0 2.19 2.19h0.24M15.4 3.99h0.24A2.19 2.19 0 0 1 17.83 6.17v3.16A2.67 2.67 0 0 0 20.5 12 2.67 2.67 0 0 0 17.83 14.67V17.83a2.19 2.19 0 0 1 -2.19 2.19h-0.24' fill='none' stroke-width='3'/><circle cx='12' cy='9.33' r='1.21' fill='currentColor'/><circle cx='12' cy='14.67' r='1.21' fill='currentColor'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.6 3.99h-0.24A2.19 2.19 0 0 0 6.17 6.17v3.16A2.67 2.67 0 0 1 3.5 12 2.67 2.67 0 0 1 6.17 14.67V17.83a2.19 2.19 0 0 0 2.19 2.19h0.24M15.4 3.99h0.24A2.19 2.19 0 0 1 17.83 6.17v3.16A2.67 2.67 0 0 0 20.5 12 2.67 2.67 0 0 0 17.83 14.67V17.83a2.19 2.19 0 0 1 -2.19 2.19h-0.24' fill='none' stroke-width='3'/><circle cx='12' cy='9.33' r='1.21' fill='currentColor'/><circle cx='12' cy='14.67' r='1.21' fill='currentColor'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.6 3.99h-0.24A2.19 2.19 0 0 0 6.17 6.17v3.16A2.67 2.67 0 0 1 3.5 12 2.67 2.67 0 0 1 6.17 14.67V17.83a2.19 2.19 0 0 0 2.19 2.19h0.24M15.4 3.99h0.24A2.19 2.19 0 0 1 17.83 6.17v3.16A2.67 2.67 0 0 0 20.5 12 2.67 2.67 0 0 0 17.83 14.67V17.83a2.19 2.19 0 0 1 -2.19 2.19h-0.24'/><circle cx='12' cy='9.33' r='1.21' fill='currentColor'/><circle cx='12' cy='14.67' r='1.21' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
