<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.15 14.05H16.37A3.46 3.46 0 1 0 15.63 7.21A4.38 4.38 0 0 0 6.93 8.06A3 3 0 0 0 7.15 14.05z'/><path d='M8.3 16.81l-0.46 0.92M12.45 16.81l-0.46 0.92M16.6 16.81l-0.46 0.92M10.15 19.58l-0.46 0.92M14.3 19.58l-0.46 0.92'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.15 14.05H16.37A3.46 3.46 0 1 0 15.63 7.21A4.38 4.38 0 0 0 6.93 8.06A3 3 0 0 0 7.15 14.05z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.3 16.81l-0.46 0.92M12.45 16.81l-0.46 0.92M16.6 16.81l-0.46 0.92M10.15 19.58l-0.46 0.92M14.3 19.58l-0.46 0.92' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.15 14.05H16.37A3.46 3.46 0 1 0 15.63 7.21A4.38 4.38 0 0 0 6.93 8.06A3 3 0 0 0 7.15 14.05z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.15 14.05H16.37A3.46 3.46 0 1 0 15.63 7.21A4.38 4.38 0 0 0 6.93 8.06A3 3 0 0 0 7.15 14.05z'/><path d='M8.3 16.81l-0.46 0.92M12.45 16.81l-0.46 0.92M16.6 16.81l-0.46 0.92M10.15 19.58l-0.46 0.92M14.3 19.58l-0.46 0.92'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.15 14.05H16.37A3.46 3.46 0 1 0 15.63 7.21A4.38 4.38 0 0 0 6.93 8.06A3 3 0 0 0 7.15 14.05z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.3 16.81l-0.46 0.92M12.45 16.81l-0.46 0.92M16.6 16.81l-0.46 0.92M10.15 19.58l-0.46 0.92M14.3 19.58l-0.46 0.92' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
