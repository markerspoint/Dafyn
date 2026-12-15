<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.79 14.2H16.69A3.71 3.71 0 1 0 15.9 6.86A4.7 4.7 0 0 0 6.56 7.77A3.22 3.22 0 0 0 6.79 14.2z'/><path d='M8.03 17.16l-0.49 0.99M12.48 17.16l-0.49 0.99M16.94 17.16l-0.49 0.99M10.01 20.14l-0.49 0.99M14.47 20.14l-0.49 0.99'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.15 14.05H16.37A3.46 3.46 0 1 0 15.63 7.21A4.38 4.38 0 0 0 6.93 8.06A3 3 0 0 0 7.15 14.05z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.3 16.81l-0.46 0.92M12.45 16.81l-0.46 0.92M16.6 16.81l-0.46 0.92M10.15 19.58l-0.46 0.92M14.3 19.58l-0.46 0.92' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.79 14.2H16.69A3.71 3.71 0 1 0 15.9 6.86A4.7 4.7 0 0 0 6.56 7.77A3.22 3.22 0 0 0 6.79 14.2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.79 14.2H16.69A3.71 3.71 0 1 0 15.9 6.86A4.7 4.7 0 0 0 6.56 7.77A3.22 3.22 0 0 0 6.79 14.2z'/><path d='M8.03 17.16l-0.49 0.99M12.48 17.16l-0.49 0.99M16.94 17.16l-0.49 0.99M10.01 20.14l-0.49 0.99M14.47 20.14l-0.49 0.99'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.15 14.05H16.37A3.46 3.46 0 1 0 15.63 7.21A4.38 4.38 0 0 0 6.93 8.06A3 3 0 0 0 7.15 14.05z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.3 16.81l-0.46 0.92M12.45 16.81l-0.46 0.92M16.6 16.81l-0.46 0.92M10.15 19.58l-0.46 0.92M14.3 19.58l-0.46 0.92' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
