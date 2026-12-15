<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.19' cy='7.79' r='3.75'/><path d='M2.88 19.95v-0.24A5.61 5.61 0 0 1 8.49 14.1h1.41a5.61 5.61 0 0 1 5.61 5.61v0.24'/><path d='M18.55 8.25v5.14M15.97 10.83h5.14'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.38' cy='8.08' r='3.49'/><path d='M3.5 19.41v-0.22A5.23 5.23 0 0 1 8.73 13.96h1.31a5.23 5.23 0 0 1 5.23 5.23v0.22z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.1 8.51v4.79M15.7 10.91h4.79' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.19' cy='7.79' r='3.75'/><path d='M2.88 19.95v-0.24A5.61 5.61 0 0 1 8.49 14.1h1.41a5.61 5.61 0 0 1 5.61 5.61v0.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.19' cy='7.79' r='3.75'/><path d='M2.88 19.95v-0.24A5.61 5.61 0 0 1 8.49 14.1h1.41a5.61 5.61 0 0 1 5.61 5.61v0.24'/><path d='M18.55 8.25v5.14M15.97 10.83h5.14'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.38' cy='8.08' r='3.49'/><path d='M3.5 19.41v-0.22A5.23 5.23 0 0 1 8.73 13.96h1.31a5.23 5.23 0 0 1 5.23 5.23v0.22z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.1 8.51v4.79M15.7 10.91h4.79' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
