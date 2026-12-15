<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.36 9.12h13.29l-1.42 8.95a1.99 1.99 0 0 1 -1.95 1.68H8.72a1.99 1.99 0 0 1 -1.95 -1.68z'/><path d='M5.36 9.12a6.64 4.87 0 0 1 13.29 0'/><path d='M5.8 12.22h12.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.36 9.12h13.29l-1.42 8.95a1.99 1.99 0 0 1 -1.95 1.68H8.72a1.99 1.99 0 0 1 -1.95 -1.68z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.36 12.22h13.29' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.36 9.12h13.29l-1.42 8.95a1.99 1.99 0 0 1 -1.95 1.68H8.72a1.99 1.99 0 0 1 -1.95 -1.68z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.36 9.12a6.64 4.87 0 0 1 13.29 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.36 9.12h13.29l-1.42 8.95a1.99 1.99 0 0 1 -1.95 1.68H8.72a1.99 1.99 0 0 1 -1.95 -1.68z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.36 9.12h13.29l-1.42 8.95a1.99 1.99 0 0 1 -1.95 1.68H8.72a1.99 1.99 0 0 1 -1.95 -1.68z'/><path d='M5.36 9.12a6.64 4.87 0 0 1 13.29 0'/><path d='M5.8 12.22h12.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
