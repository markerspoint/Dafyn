<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='13.01' width='8.36' height='7.6' rx='2.53'/><rect x='12.76' y='13.01' width='8.36' height='7.6' rx='2.53'/><rect x='7.7' y='3.38' width='8.62' height='7.6' rx='2.53'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.94' width='7.79' height='7.08' rx='2.36'/><rect x='12.71' y='12.94' width='7.79' height='7.08' rx='2.36'/><rect x='7.99' y='3.97' width='8.03' height='7.08' rx='2.36'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='13.01' width='8.36' height='7.6' rx='2.53'/><rect x='12.76' y='13.01' width='8.36' height='7.6' rx='2.53'/><rect x='7.7' y='3.38' width='8.62' height='7.6' rx='2.53'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='13.01' width='8.36' height='7.6' rx='2.53'/><rect x='12.76' y='13.01' width='8.36' height='7.6' rx='2.53'/><rect x='7.7' y='3.38' width='8.62' height='7.6' rx='2.53'/></g>", "color": "<g fill=\"#fdba74\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.94' width='7.79' height='7.08' rx='2.36'/><rect x='12.71' y='12.94' width='7.79' height='7.08' rx='2.36'/><rect x='7.99' y='3.97' width='8.03' height='7.08' rx='2.36'/></g><g fill=\"#f97316\" stroke=\"none\"><path d='M10.3 3H13.7Q14.3 3 15 3.2Q15.6 3.5 16 4Q16.5 4.4 16.8 5Q17 5.6 17 6.3V8.7Q17 9.4 16.8 10Q16.5 10.6 16 11.1Q15.6 11.5 15 11.8Q14.3 12.1 13.7 12.1H10.3Q9.7 12.1 9 11.8Q8.4 11.5 8 11.1Q7.5 10.6 7.3 10Q7 9.4 7 8.7L7 6.3Q7 5.6 7.3 5Q7.5 4.4 8 4Q8.4 3.5 9 3.2Q9.7 3 10.3 3Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
