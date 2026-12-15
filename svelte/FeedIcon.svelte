<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 10.39h13.78l-1.29 8.5a1.84 1.84 0 0 1 -1.84 1.61H8.23a1.84 1.84 0 0 1 -1.84 -1.61z'/><path d='M6.72 10.39c0.92 -1.84 2.99 -2.99 5.28 -2.99s4.36 1.15 5.28 2.99z'/><path d='M6.72 14.3h10.57'/><path d='M5.34 10.16a6.66 6.66 0 0 1 13.32 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 10.39h12.86' stroke-width='1.4'/><path d='M6.72 14.3h10.57'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 10.39h13.78l-1.29 8.5a1.84 1.84 0 0 1 -1.84 1.61H8.23a1.84 1.84 0 0 1 -1.84 -1.61z'/><path d='M6.72 10.39c0.92 -1.84 2.99 -2.99 5.28 -2.99s4.36 1.15 5.28 2.99z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.34 10.16a6.66 6.66 0 0 1 13.32 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.11 10.39h13.78l-1.29 8.5a1.84 1.84 0 0 1 -1.84 1.61H8.23a1.84 1.84 0 0 1 -1.84 -1.61z'/><path d='M6.72 10.39c0.92 -1.84 2.99 -2.99 5.28 -2.99s4.36 1.15 5.28 2.99z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 10.39h13.78l-1.29 8.5a1.84 1.84 0 0 1 -1.84 1.61H8.23a1.84 1.84 0 0 1 -1.84 -1.61z'/><path d='M6.72 10.39c0.92 -1.84 2.99 -2.99 5.28 -2.99s4.36 1.15 5.28 2.99z'/><path d='M6.72 14.3h10.57'/><path d='M5.34 10.16a6.66 6.66 0 0 1 13.32 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
