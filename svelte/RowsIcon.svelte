<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.41' y='3.41' width='17.18' height='3.76' rx='1.88'/><rect x='3.41' y='10.12' width='17.18' height='3.76' rx='1.88'/><rect x='3.41' y='16.83' width='17.18' height='3.76' rx='1.88'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4' width='16' height='3.5' rx='1.75'/><rect x='4' y='10.25' width='16' height='3.5' rx='1.75'/><rect x='4' y='16.5' width='16' height='3.5' rx='1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.41' y='3.41' width='17.18' height='3.76' rx='1.88'/><rect x='3.41' y='10.12' width='17.18' height='3.76' rx='1.88'/><rect x='3.41' y='16.83' width='17.18' height='3.76' rx='1.88'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.41' y='3.41' width='17.18' height='3.76' rx='1.88'/><rect x='3.41' y='10.12' width='17.18' height='3.76' rx='1.88'/><rect x='3.41' y='16.83' width='17.18' height='3.76' rx='1.88'/></g>", "color": "<g fill=\"#fca5a5\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4' width='16' height='3.5' rx='1.75'/><rect x='4' y='10.25' width='16' height='3.5' rx='1.75'/><rect x='4' y='16.5' width='16' height='3.5' rx='1.75'/></g><g fill=\"#ef4444\" stroke=\"none\"><path d='M5.8 9.2H18.2Q18.8 9.2 19.3 9.5Q19.8 9.7 20.2 10.1Q20.6 10.4 20.8 10.9Q21 11.4 21 12Q21 12.6 20.8 13.1Q20.6 13.6 20.2 13.9Q19.8 14.3 19.3 14.5Q18.8 14.8 18.3 14.8H5.8Q5.2 14.8 4.7 14.5Q4.2 14.3 3.8 13.9Q3.4 13.6 3.2 13.1Q3 12.6 3 12Q3 11.4 3.2 10.9Q3.4 10.4 3.8 10.1Q4.2 9.7 4.7 9.5Q5.2 9.2 5.8 9.2ZM5.8 3H18.2Q18.8 3 19.3 3.2Q19.8 3.4 20.2 3.8Q20.6 4.2 20.8 4.7Q21 5.2 21 5.8Q21 6.3 20.8 6.8Q20.6 7.3 20.2 7.7Q19.8 8.1 19.3 8.3Q18.8 8.5 18.3 8.5H5.8Q5.2 8.5 4.7 8.3Q4.2 8.1 3.8 7.7Q3.4 7.3 3.2 6.8Q3 6.3 3 5.8Q3 5.2 3.2 4.7Q3.4 4.2 3.8 3.8Q4.2 3.4 4.7 3.2Q5.2 3 5.8 3Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
