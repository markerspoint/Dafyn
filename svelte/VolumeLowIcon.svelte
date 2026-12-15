<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.15 8.78L7.49 8.78Q8.56 8.78 9.38 8.08L12.96 5.05Q13.93 4.22 13.93 5.51L13.93 18.49Q13.93 19.78 12.96 18.95L9.38 15.92Q8.56 15.22 7.49 15.22L6.15 15.22Q4.54 15.22 4.54 13.61L4.54 10.39Q4.54 8.78 6.15 8.78z'/><path d='M18.23 8.78a4.83 4.83 0 0 1 0 6.44'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.55 9L7.8 9Q8.8 9 9.56 8.35L12.89 5.53Q13.8 4.75 13.8 5.95L13.8 18.05Q13.8 19.25 12.89 18.47L9.56 15.65Q8.8 15 7.8 15L6.55 15Q5.05 15 5.05 13.5L5.05 10.5Q5.05 9 6.55 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.8 9a4.5 4.5 0 0 1 0 6' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.15 8.78L7.49 8.78Q8.56 8.78 9.38 8.08L12.96 5.05Q13.93 4.22 13.93 5.51L13.93 18.49Q13.93 19.78 12.96 18.95L9.38 15.92Q8.56 15.22 7.49 15.22L6.15 15.22Q4.54 15.22 4.54 13.61L4.54 10.39Q4.54 8.78 6.15 8.78z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.15 8.78L7.49 8.78Q8.56 8.78 9.38 8.08L12.96 5.05Q13.93 4.22 13.93 5.51L13.93 18.49Q13.93 19.78 12.96 18.95L9.38 15.92Q8.56 15.22 7.49 15.22L6.15 15.22Q4.54 15.22 4.54 13.61L4.54 10.39Q4.54 8.78 6.15 8.78z'/><path d='M18.23 8.78a4.83 4.83 0 0 1 0 6.44'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.55 9L7.8 9Q8.8 9 9.56 8.35L12.89 5.53Q13.8 4.75 13.8 5.95L13.8 18.05Q13.8 19.25 12.89 18.47L9.56 15.65Q8.8 15 7.8 15L6.55 15Q5.05 15 5.05 13.5L5.05 10.5Q5.05 9 6.55 9z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.8 9a4.5 4.5 0 0 1 0 6' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
