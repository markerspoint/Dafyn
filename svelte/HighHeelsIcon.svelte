<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.12Q3.5 5.14 4.18 5.86L5.91 7.67Q7.94 9.82 10.73 10.82L12.52 11.46Q14.84 12.28 17.06 13.35L19.17 14.35Q20.5 14.99 20.5 16.47L20.5 16.96Q20.5 17.95 19.52 17.95L16.31 17.95Q14.84 17.95 13.67 17.04L9.95 14.13Q9.17 13.52 8.18 13.39L7.69 13.33Q7.2 13.27 7.15 13.76L6.76 17.95Q6.71 18.44 6.21 18.44L5.47 18.44Q4.98 18.44 4.88 17.96L3.69 11.77Q3.5 10.81 3.5 9.82z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.12Q3.5 5.14 4.18 5.86L5.91 7.67Q7.94 9.82 10.73 10.82L12.52 11.46Q14.84 12.28 17.06 13.35L19.17 14.35Q20.5 14.99 20.5 16.47L20.5 16.96Q20.5 17.95 19.52 17.95L16.31 17.95Q14.84 17.95 13.67 17.04L9.95 14.13Q9.17 13.52 8.18 13.39L7.69 13.33Q7.2 13.27 7.15 13.76L6.76 17.95Q6.71 18.44 6.21 18.44L5.47 18.44Q4.98 18.44 4.88 17.96L3.69 11.77Q3.5 10.81 3.5 9.82z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 6.12Q3.5 5.14 4.18 5.86L5.91 7.67Q7.94 9.82 10.73 10.82L12.52 11.46Q14.84 12.28 17.06 13.35L19.17 14.35Q20.5 14.99 20.5 16.47L20.5 16.96Q20.5 17.95 19.52 17.95L16.31 17.95Q14.84 17.95 13.67 17.04L9.95 14.13Q9.17 13.52 8.18 13.39L7.69 13.33Q7.2 13.27 7.15 13.76L6.76 17.95Q6.71 18.44 6.21 18.44L5.47 18.44Q4.98 18.44 4.88 17.96L3.69 11.77Q3.5 10.81 3.5 9.82z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.12Q3.5 5.14 4.18 5.86L5.91 7.67Q7.94 9.82 10.73 10.82L12.52 11.46Q14.84 12.28 17.06 13.35L19.17 14.35Q20.5 14.99 20.5 16.47L20.5 16.96Q20.5 17.95 19.52 17.95L16.31 17.95Q14.84 17.95 13.67 17.04L9.95 14.13Q9.17 13.52 8.18 13.39L7.69 13.33Q7.2 13.27 7.15 13.76L6.76 17.95Q6.71 18.44 6.21 18.44L5.47 18.44Q4.98 18.44 4.88 17.96L3.69 11.77Q3.5 10.81 3.5 9.82z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
