<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 3.5C5.73 7.53 12 9.76 9.76 13.79 8.42 16.25 8.86 18.71 10.21 20.5'/><path d='M14.23 3.5C12 7.53 18.26 9.76 16.02 13.79 14.68 16.25 15.13 18.71 16.47 20.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 3.5C5.73 7.53 12 9.76 9.76 13.79 8.42 16.25 8.86 18.71 10.21 20.5L16.47 20.5C15.13 18.71 14.68 16.25 16.02 13.79 18.26 9.76 12 7.53 14.23 3.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.97 3.5C5.73 7.53 12 9.76 9.76 13.79 8.42 16.25 8.86 18.71 10.21 20.5L16.47 20.5C15.13 18.71 14.68 16.25 16.02 13.79 18.26 9.76 12 7.53 14.23 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 3.5C5.73 7.53 12 9.76 9.76 13.79 8.42 16.25 8.86 18.71 10.21 20.5'/><path d='M14.23 3.5C12 7.53 18.26 9.76 16.02 13.79 14.68 16.25 15.13 18.71 16.47 20.5'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 3.5C5.73 7.53 12 9.76 9.76 13.79 8.42 16.25 8.86 18.71 10.21 20.5L16.47 20.5C15.13 18.71 14.68 16.25 16.02 13.79 18.26 9.76 12 7.53 14.23 3.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
