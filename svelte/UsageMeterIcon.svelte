<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.93 19.25A8.5 8.5 0 0 1 5.82 8.6L8.58 11.35A4.75 4.75 0 0 0 9.58 16.6z'/><path d='M8.3 6.12A8.5 8.5 0 0 1 17.58 6.12L14.83 8.88A4.75 4.75 0 0 0 11.05 8.88z'/><path d='M18.7 9.96A6.62 6.62 0 0 1 17.62 17.92'/><path d='M12.94 13.24l1.75 -1.75'/><circle cx='12.94' cy='13.24' r='1' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.93 19.25A8.5 8.5 0 0 1 5.82 8.6L8.58 11.35A4.75 4.75 0 0 0 9.58 16.6z'/><path d='M8.3 6.12A8.5 8.5 0 0 1 17.58 6.12L14.83 8.88A4.75 4.75 0 0 0 11.05 8.88z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.7 9.96A6.62 6.62 0 0 1 17.62 17.92'/><path d='M12.94 13.24l1.75 -1.75'/><circle cx='12.94' cy='13.24' r='1' fill='currentColor'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.93 19.25A8.5 8.5 0 0 1 5.82 8.6L8.58 11.35A4.75 4.75 0 0 0 9.58 16.6z'/><path d='M8.3 6.12A8.5 8.5 0 0 1 17.58 6.12L14.83 8.88A4.75 4.75 0 0 0 11.05 8.88z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.93 19.25A8.5 8.5 0 0 1 5.82 8.6L8.58 11.35A4.75 4.75 0 0 0 9.58 16.6z'/><path d='M8.3 6.12A8.5 8.5 0 0 1 17.58 6.12L14.83 8.88A4.75 4.75 0 0 0 11.05 8.88z'/><path d='M18.7 9.96A6.62 6.62 0 0 1 17.62 17.92'/><path d='M12.94 13.24l1.75 -1.75'/><circle cx='12.94' cy='13.24' r='1' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
