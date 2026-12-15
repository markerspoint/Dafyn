<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.83 3.5Q15.57 8.19 20.25 8.92Q15.57 9.66 14.83 14.34Q14.09 9.66 9.41 8.92Q14.09 8.19 14.83 3.5z'/><path d='M3.75 20.5l7.39 -7.39'/><circle cx='8.18' cy='4.74' r='0.99' fill='currentColor' stroke='none'/><circle cx='19.51' cy='15.08' r='0.99' fill='currentColor' stroke='none'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.83 3.5Q15.57 8.19 20.25 8.92Q15.57 9.66 14.83 14.34Q14.09 9.66 9.41 8.92Q14.09 8.19 14.83 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 20.5l7.39 -7.39'/><circle cx='8.18' cy='4.74' r='0.99' fill='currentColor' stroke='none'/><circle cx='19.51' cy='15.08' r='0.99' fill='currentColor' stroke='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14.83 3.5Q15.57 8.19 20.25 8.92Q15.57 9.66 14.83 14.34Q14.09 9.66 9.41 8.92Q14.09 8.19 14.83 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.83 3.5Q15.57 8.19 20.25 8.92Q15.57 9.66 14.83 14.34Q14.09 9.66 9.41 8.92Q14.09 8.19 14.83 3.5z'/><path d='M3.75 20.5l7.39 -7.39'/><circle cx='8.18' cy='4.74' r='0.99' fill='currentColor' stroke='none'/><circle cx='19.51' cy='15.08' r='0.99' fill='currentColor' stroke='none'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.83 3.5Q15.57 8.19 20.25 8.92Q15.57 9.66 14.83 14.34Q14.09 9.66 9.41 8.92Q14.09 8.19 14.83 3.5z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 20.5l7.39 -7.39'/><circle cx='8.18' cy='4.74' r='0.99' fill='#14b8a6' stroke='none'/><circle cx='19.51' cy='15.08' r='0.99' fill='#14b8a6' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
