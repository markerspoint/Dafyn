<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.99 19.26A8.5 8.5 0 0 1 4.88 8.61L7.64 11.36A4.75 4.75 0 0 0 8.64 16.61z'/><path d='M7.36 6.13A8.5 8.5 0 0 1 16.64 6.13L13.89 8.89A4.75 4.75 0 0 0 10.11 8.89z'/><path d='M17.76 9.97A6.62 6.62 0 0 1 16.68 17.93'/><path d='M12 13.25l1.75-1.75'/><circle cx='12' cy='13.25' r='1' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.99 19.26A8.5 8.5 0 0 1 4.88 8.61L7.64 11.36A4.75 4.75 0 0 0 8.64 16.61z'/><path d='M7.36 6.13A8.5 8.5 0 0 1 16.64 6.13L13.89 8.89A4.75 4.75 0 0 0 10.11 8.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.76 9.97A6.62 6.62 0 0 1 16.68 17.93'/><path d='M12 13.25l1.75-1.75'/><circle cx='12' cy='13.25' r='1' fill='currentColor'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.99 19.26A8.5 8.5 0 0 1 4.88 8.61L7.64 11.36A4.75 4.75 0 0 0 8.64 16.61z'/><path d='M7.36 6.13A8.5 8.5 0 0 1 16.64 6.13L13.89 8.89A4.75 4.75 0 0 0 10.11 8.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.99 19.26A8.5 8.5 0 0 1 4.88 8.61L7.64 11.36A4.75 4.75 0 0 0 8.64 16.61z'/><path d='M7.36 6.13A8.5 8.5 0 0 1 16.64 6.13L13.89 8.89A4.75 4.75 0 0 0 10.11 8.89z'/><path d='M17.76 9.97A6.62 6.62 0 0 1 16.68 17.93'/><path d='M12 13.25l1.75-1.75'/><circle cx='12' cy='13.25' r='1' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
