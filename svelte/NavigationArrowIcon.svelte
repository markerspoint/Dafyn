<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.55 3.95c.95-.4 1.9.55 1.5 1.5l-6.15 14.5c-.4.95-1.75.9-2.05-.1l-1.75-5.75a1.5 1.5 0 0 0-1-1l-5.75-1.75c-1-.3-1.05-1.65-.1-2.05z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.55 3.95c.95-.4 1.9.55 1.5 1.5l-6.15 14.5c-.4.95-1.75.9-2.05-.1l-1.75-5.75a1.5 1.5 0 0 0-1-1l-5.75-1.75c-1-.3-1.05-1.65-.1-2.05z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M18.55 3.95c.95-.4 1.9.55 1.5 1.5l-6.15 14.5c-.4.95-1.75.9-2.05-.1l-1.75-5.75a1.5 1.5 0 0 0-1-1l-5.75-1.75c-1-.3-1.05-1.65-.1-2.05z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.55 3.95c.95-.4 1.9.55 1.5 1.5l-6.15 14.5c-.4.95-1.75.9-2.05-.1l-1.75-5.75a1.5 1.5 0 0 0-1-1l-5.75-1.75c-1-.3-1.05-1.65-.1-2.05z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
