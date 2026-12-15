<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.59 15.62L15.97 20.30A8.75 8.75 0 0 1 8.03 20.30L10.41 15.62A3.5 3.5 0 0 0 13.59 15.62z'/><path d='M8.50 12.32L3.26 12.04A8.75 8.75 0 0 1 7.23 5.16L10.09 9.56A3.5 3.5 0 0 0 8.50 12.32z'/><path d='M13.91 9.56L16.77 5.16A8.75 8.75 0 0 1 20.74 12.04L15.50 12.32A3.5 3.5 0 0 0 13.91 9.56z'/><circle cx='12' cy='12.5' r='1.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.59 15.62L15.97 20.30A8.75 8.75 0 0 1 8.03 20.30L10.41 15.62A3.5 3.5 0 0 0 13.59 15.62z'/><path d='M8.50 12.32L3.26 12.04A8.75 8.75 0 0 1 7.23 5.16L10.09 9.56A3.5 3.5 0 0 0 8.50 12.32z'/><path d='M13.91 9.56L16.77 5.16A8.75 8.75 0 0 1 20.74 12.04L15.50 12.32A3.5 3.5 0 0 0 13.91 9.56z'/><circle cx='12' cy='12.5' r='1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.59 15.62L15.97 20.30A8.75 8.75 0 0 1 8.03 20.30L10.41 15.62A3.5 3.5 0 0 0 13.59 15.62z'/><path d='M8.50 12.32L3.26 12.04A8.75 8.75 0 0 1 7.23 5.16L10.09 9.56A3.5 3.5 0 0 0 8.50 12.32z'/><path d='M13.91 9.56L16.77 5.16A8.75 8.75 0 0 1 20.74 12.04L15.50 12.32A3.5 3.5 0 0 0 13.91 9.56z'/><circle cx='12' cy='12.5' r='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.59 15.62L15.97 20.30A8.75 8.75 0 0 1 8.03 20.30L10.41 15.62A3.5 3.5 0 0 0 13.59 15.62z'/><path d='M8.50 12.32L3.26 12.04A8.75 8.75 0 0 1 7.23 5.16L10.09 9.56A3.5 3.5 0 0 0 8.50 12.32z'/><path d='M13.91 9.56L16.77 5.16A8.75 8.75 0 0 1 20.74 12.04L15.50 12.32A3.5 3.5 0 0 0 13.91 9.56z'/><circle cx='12' cy='12.5' r='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
