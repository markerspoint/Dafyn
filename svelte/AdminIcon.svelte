<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='8' r='3.75'/><path d='M3 20.5a5.75 5.75 0 0 1 11.5 0z'/><path d='M18 4.25 L19.03 6.58 L21.57 6.84 L19.66 8.54 L20.2 11.03 L18 9.75 L15.8 11.03 L16.34 8.54 L14.43 6.84 L16.97 6.58z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='8' r='3.75'/><path d='M3 20.5a5.75 5.75 0 0 1 11.5 0z'/><path d='M18 4.25 L19.03 6.58 L21.57 6.84 L19.66 8.54 L20.2 11.03 L18 9.75 L15.8 11.03 L16.34 8.54 L14.43 6.84 L16.97 6.58z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8.75' cy='8' r='3.75'/><path d='M3 20.5a5.75 5.75 0 0 1 11.5 0z'/><path d='M18 4.25 L19.03 6.58 L21.57 6.84 L19.66 8.54 L20.2 11.03 L18 9.75 L15.8 11.03 L16.34 8.54 L14.43 6.84 L16.97 6.58z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='8' r='3.75'/><path d='M3 20.5a5.75 5.75 0 0 1 11.5 0z'/><path d='M18 4.25 L19.03 6.58 L21.57 6.84 L19.66 8.54 L20.2 11.03 L18 9.75 L15.8 11.03 L16.34 8.54 L14.43 6.84 L16.97 6.58z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
