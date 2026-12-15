<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.89 4.27A8.75 8.75 0 0 1 16.11 4.27L13.53 9.13A3.25 3.25 0 0 0 10.47 9.13z'/><path d='M20.74 12.31A8.75 8.75 0 0 1 16.64 19.42L13.72 14.76A3.25 3.25 0 0 0 15.25 12.11z'/><path d='M7.36 19.42A8.75 8.75 0 0 1 3.26 12.31L8.75 12.11A3.25 3.25 0 0 0 10.28 14.76z'/><circle cx='12' cy='12' r='.75' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.89 4.27A8.75 8.75 0 0 1 16.11 4.27L13.53 9.13A3.25 3.25 0 0 0 10.47 9.13z'/><path d='M20.74 12.31A8.75 8.75 0 0 1 16.64 19.42L13.72 14.76A3.25 3.25 0 0 0 15.25 12.11z'/><path d='M7.36 19.42A8.75 8.75 0 0 1 3.26 12.31L8.75 12.11A3.25 3.25 0 0 0 10.28 14.76z'/><circle cx='12' cy='12' r='.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.89 4.27A8.75 8.75 0 0 1 16.11 4.27L13.53 9.13A3.25 3.25 0 0 0 10.47 9.13z'/><path d='M20.74 12.31A8.75 8.75 0 0 1 16.64 19.42L13.72 14.76A3.25 3.25 0 0 0 15.25 12.11z'/><path d='M7.36 19.42A8.75 8.75 0 0 1 3.26 12.31L8.75 12.11A3.25 3.25 0 0 0 10.28 14.76z'/><circle cx='12' cy='12' r='.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.89 4.27A8.75 8.75 0 0 1 16.11 4.27L13.53 9.13A3.25 3.25 0 0 0 10.47 9.13z'/><path d='M20.74 12.31A8.75 8.75 0 0 1 16.64 19.42L13.72 14.76A3.25 3.25 0 0 0 15.25 12.11z'/><path d='M7.36 19.42A8.75 8.75 0 0 1 3.26 12.31L8.75 12.11A3.25 3.25 0 0 0 10.28 14.76z'/><circle cx='12' cy='12' r='.75' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
