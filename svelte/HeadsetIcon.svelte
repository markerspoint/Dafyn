<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.1 13.32v-1.92a7.9 7.9 0 0 1 15.8 0v1.92'/><rect x='3.86' y='11.88' width='4.31' height='6.23' rx='1.92'/><rect x='15.83' y='11.88' width='4.31' height='6.23' rx='1.92'/><path d='M17.99 18.1a2.39 2.39 0 0 1 -2.39 2.39H13.44'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.86' y='11.88' width='4.31' height='6.23' rx='1.92'/><rect x='15.83' y='11.88' width='4.31' height='6.23' rx='1.92'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.1 13.32v-1.92a7.9 7.9 0 0 1 15.8 0v1.92' stroke-width='1.5'/><path d='M17.99 18.1a2.39 2.39 0 0 1 -2.39 2.39H13.44' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.86' y='11.88' width='4.31' height='6.23' rx='1.92'/><rect x='15.83' y='11.88' width='4.31' height='6.23' rx='1.92'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.1 13.32v-1.92a7.9 7.9 0 0 1 15.8 0v1.92'/><rect x='3.86' y='11.88' width='4.31' height='6.23' rx='1.92'/><rect x='15.83' y='11.88' width='4.31' height='6.23' rx='1.92'/><path d='M17.99 18.1a2.39 2.39 0 0 1 -2.39 2.39H13.44'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.86' y='11.88' width='4.31' height='6.23' rx='1.92'/><rect x='15.83' y='11.88' width='4.31' height='6.23' rx='1.92'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.1 13.32v-1.92a7.9 7.9 0 0 1 15.8 0v1.92' stroke-width='1.5'/><path d='M17.99 18.1a2.39 2.39 0 0 1 -2.39 2.39H13.44' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
