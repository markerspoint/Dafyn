<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.22 3.95 21.12 7.71 15.22 11.46z'/><path d='M8.78 12.54 2.88 16.29 8.78 20.05z'/><path d='M2.88 7.71h12.35M21.12 16.29H8.78'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 4.5 20.5 8 15 11.5z'/><path d='M9 12.5 3.5 16 9 19.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8h11.5M20.5 16H9' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M15.22 3.95 21.12 7.71 15.22 11.46z'/><path d='M8.78 12.54 2.88 16.29 8.78 20.05z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.22 3.95 21.12 7.71 15.22 11.46z'/><path d='M8.78 12.54 2.88 16.29 8.78 20.05z'/><path d='M2.88 7.71h12.35M21.12 16.29H8.78'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 4.5 20.5 8 15 11.5z'/><path d='M9 12.5 3.5 16 9 19.5z'/></g><g fill=\"none\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8h11.5M20.5 16H9' stroke-width='1.5'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M15.5 3.7 21 7.2Q21.2 7.3 21.3 7.4Q21.4 7.6 21.5 7.8Q21.5 8 21.5 8.2Q21.5 8.4 21.3 8.5Q21.2 8.7 21 8.8L15.5 12.3Q15.4 12.5 15.2 12.5Q15 12.5 14.8 12.5Q14.6 12.4 14.4 12.3Q14.3 12.2 14.2 12Q14 11.8 14 11.5V8.8H3.5Q3.4 8.8 3.2 8.7Q3.1 8.6 3 8.5Q2.9 8.4 2.8 8.3Q2.8 8.1 2.8 8Q2.8 7.9 2.8 7.7Q2.9 7.6 3 7.5Q3.1 7.4 3.2 7.3Q3.4 7.2 3.5 7.2H14V4.5Q14 4.3 14.1 4.1Q14.2 3.9 14.3 3.8Q14.4 3.7 14.6 3.6Q14.8 3.5 15 3.5Q15.3 3.5 15.5 3.7Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
