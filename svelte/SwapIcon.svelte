<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.63 6.58Q21.39 7.17 20.63 7.76L16.25 11.14Q15.49 11.73 15.49 10.77L15.49 3.57Q15.49 2.61 16.25 3.2Z'/><path d='M3.37 17.42Q2.61 16.83 3.37 16.24L7.75 12.86Q8.51 12.27 8.51 13.23L8.51 20.43Q8.51 21.39 7.75 20.8Z'/><path d='M2.88 7.17H15.49M21.12 16.83H8.51'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 6.95Q20.75 7.5 20.04 8.05L15.96 11.2Q15.25 11.75 15.25 10.85L15.25 4.15Q15.25 3.25 15.96 3.8Z'/><path d='M3.96 17.05Q3.25 16.5 3.96 15.95L8.04 12.8Q8.75 12.25 8.75 13.15L8.75 19.85Q8.75 20.75 8.04 20.2Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5H15.25M20.5 16.5H8.75' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.63 6.58Q21.39 7.17 20.63 7.76L16.25 11.14Q15.49 11.73 15.49 10.77L15.49 3.57Q15.49 2.61 16.25 3.2Z'/><path d='M3.37 17.42Q2.61 16.83 3.37 16.24L7.75 12.86Q8.51 12.27 8.51 13.23L8.51 20.43Q8.51 21.39 7.75 20.8Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.63 6.58Q21.39 7.17 20.63 7.76L16.25 11.14Q15.49 11.73 15.49 10.77L15.49 3.57Q15.49 2.61 16.25 3.2Z'/><path d='M3.37 17.42Q2.61 16.83 3.37 16.24L7.75 12.86Q8.51 12.27 8.51 13.23L8.51 20.43Q8.51 21.39 7.75 20.8Z'/><path d='M2.88 7.17H15.49M21.12 16.83H8.51'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 6.95Q20.75 7.5 20.04 8.05L15.96 11.2Q15.25 11.75 15.25 10.85L15.25 4.15Q15.25 3.25 15.96 3.8Z'/><path d='M3.96 17.05Q3.25 16.5 3.96 15.95L8.04 12.8Q8.75 12.25 8.75 13.15L8.75 19.85Q8.75 20.75 8.04 20.2Z'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5H15.25M20.5 16.5H8.75' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
