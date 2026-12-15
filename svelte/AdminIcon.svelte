<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.52' cy='7.71' r='3.68'/><path d='M2.88 19.99a5.65 5.65 0 0 1 11.3 0z'/><path d='M17.61 4.02L18.63 6.31L21.12 6.57L19.25 8.23L19.78 10.68L17.61 9.42L15.46 10.68L15.98 8.23L14.1 6.57L16.61 6.31z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.76' cy='8' r='3.43'/><path d='M3.5 19.44a5.26 5.26 0 0 1 10.53 0z'/><path d='M17.23 4.57L18.18 6.7L20.5 6.94L18.75 8.49L19.25 10.77L17.23 9.6L15.22 10.77L15.71 8.49L13.96 6.94L16.29 6.7z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8.52' cy='7.71' r='3.68'/><path d='M2.88 19.99a5.65 5.65 0 0 1 11.3 0z'/><path d='M17.61 4.02L18.63 6.31L21.12 6.57L19.25 8.23L19.78 10.68L17.61 9.42L15.46 10.68L15.98 8.23L14.1 6.57L16.61 6.31z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.52' cy='7.71' r='3.68'/><path d='M2.88 19.99a5.65 5.65 0 0 1 11.3 0z'/><path d='M17.61 4.02L18.63 6.31L21.12 6.57L19.25 8.23L19.78 10.68L17.61 9.42L15.46 10.68L15.98 8.23L14.1 6.57L16.61 6.31z'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.76' cy='8' r='3.43'/><path d='M3.5 19.44a5.26 5.26 0 0 1 10.53 0z'/><path d='M17.23 4.57L18.18 6.7L20.5 6.94L18.75 8.49L19.25 10.77L17.23 9.6L15.22 10.77L15.71 8.49L13.96 6.94L16.29 6.7z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
