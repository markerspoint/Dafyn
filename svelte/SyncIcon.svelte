<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.95 12A8.05 8.05 0 0 1 18.87 7.81M20.05 12a8.05 8.05 0 0 1 -14.92 4.19'/><path d='M19.51 3.14v5.1h-5.1M4.49 20.86V15.76h5.1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19 3.75v4.75h-4.75z'/><path d='M5 20.25V15.5h4.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 12A7.5 7.5 0 0 1 18.4 8.1M19.5 12a7.5 7.5 0 0 1-13.9 3.9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.51 3.14v5.1h-5.1z'/><path d='M4.49 20.86V15.76h5.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.95 12A8.05 8.05 0 0 1 18.87 7.81M20.05 12a8.05 8.05 0 0 1 -14.92 4.19'/><path d='M19.51 3.14v5.1h-5.1M4.49 20.86V15.76h5.1'/></g>", "color": "<g fill=\"#5eead4\" stroke=\"#5eead4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19 3.75v4.75h-4.75z'/><path d='M5 20.25V15.5h4.75z'/></g><g fill=\"none\" stroke=\"#5eead4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 12A7.5 7.5 0 0 1 18.4 8.1M19.5 12a7.5 7.5 0 0 1-13.9 3.9'/></g><g fill=\"#14b8a6\" stroke=\"none\"><path d='M20 3.8V8.5Q20 8.7 19.9 8.9Q19.8 9.1 19.7 9.2Q19.6 9.3 19.4 9.4Q19.2 9.5 19 9.5H14.2Q14.1 9.5 13.9 9.4Q13.7 9.3 13.5 9.2Q13.4 9.1 13.3 8.9Q13.2 8.7 13.2 8.5Q13.2 8.1 13.5 7.8L15.1 6.3Q14.7 6.1 14.4 6Q13.4 5.6 12.4 5.5Q11.3 5.5 10.2 5.8Q9.2 6 8.3 6.7Q7.5 7.2 6.8 8.1Q6.2 8.9 5.8 9.9Q5.5 10.9 5.5 12Q5.5 12.2 5.4 12.4Q5.3 12.6 5.2 12.7Q5.1 12.8 4.9 12.9Q4.7 13 4.5 13Q4.3 13 4.1 12.9Q3.9 12.8 3.8 12.7Q3.7 12.6 3.6 12.4Q3.5 12.2 3.5 12Q3.5 10.6 4 9.3Q4.4 8 5.2 6.9Q6.1 5.8 7.2 5Q8.3 4.2 9.7 3.8Q11.1 3.4 12.5 3.5Q13.8 3.6 15.1 4.1Q15.9 4.4 16.5 4.8L18.3 3Q18.4 2.9 18.6 2.8Q18.8 2.7 19 2.7Q19.2 2.7 19.4 2.8Q19.6 2.9 19.7 3Q20 3.3 20 3.8Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
