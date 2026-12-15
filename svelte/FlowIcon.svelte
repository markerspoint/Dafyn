<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='8.59' height='6.44' rx='2.42'/><rect x='12.54' y='14.68' width='8.59' height='6.44' rx='2.42'/><path d='M7.17 9.32v5.37a3.22 3.22 0 0 0 3.22 3.22h1.07M9.85 15.76l2.15 2.15-2.15 2.15'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='8' height='6' rx='2.25'/><rect x='12.5' y='14.5' width='8' height='6' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 9.5v5a3 3 0 0 0 3 3h1M10 15.5l2 2-2 2' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='2.88' width='8.59' height='6.44' rx='2.42'/><rect x='12.54' y='14.68' width='8.59' height='6.44' rx='2.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='8.59' height='6.44' rx='2.42'/><rect x='12.54' y='14.68' width='8.59' height='6.44' rx='2.42'/><path d='M7.17 9.32v5.37a3.22 3.22 0 0 0 3.22 3.22h1.07M9.85 15.76l2.15 2.15-2.15 2.15'/></g>", "color": "<g fill=\"#f9a8d4\" stroke=\"#f9a8d4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='8' height='6' rx='2.25'/><rect x='12.5' y='14.5' width='8' height='6' rx='2.25'/></g><g fill=\"none\" stroke=\"#f9a8d4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 9.5v5a3 3 0 0 0 3 3h1M10 15.5l2 2-2 2' stroke-width='1.5'/></g><g fill=\"#ec4899\" stroke=\"none\"><path d='M5.8 2.5H9.2Q9.9 2.5 10.5 2.8Q11.1 3 11.5 3.5Q12 3.9 12.2 4.5Q12.5 5.1 12.5 5.8V7.2Q12.5 7.9 12.2 8.5Q12 9.1 11.5 9.5Q11.1 10 10.5 10.2Q9.9 10.5 9.2 10.5H5.8Q5.1 10.5 4.5 10.2Q3.9 10 3.5 9.5Q3 9.1 2.8 8.5Q2.5 7.9 2.5 7.3L2.5 5.8Q2.5 5.1 2.8 4.5Q3 3.9 3.5 3.5Q3.9 3 4.5 2.8Q5.1 2.5 5.8 2.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
