<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c1.1 0 1.75 1.2 1.75 2.5V9.5l6.9 4.05a1.2 1.2 0 0 1 .6 1.05v.75a.75.75 0 0 1-.95.7l-6.55-1.8V18l2.1 1.6a.8.8 0 0 1 .3.65v.5a.6.6 0 0 1-.8.55L12 20.25l-3.35 1.05a.6.6 0 0 1-.8-.55v-.5a.8.8 0 0 1 .3-.65L10.25 18v-3.75L3.7 16.05a.75.75 0 0 1-.95-.7v-.75a1.2 1.2 0 0 1 .6-1.05l6.9-4.05V5.25c0-1.3.65-2.5 1.75-2.5z' transform='rotate(45 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c1.1 0 1.75 1.2 1.75 2.5V9.5l6.9 4.05a1.2 1.2 0 0 1 .6 1.05v.75a.75.75 0 0 1-.95.7l-6.55-1.8V18l2.1 1.6a.8.8 0 0 1 .3.65v.5a.6.6 0 0 1-.8.55L12 20.25l-3.35 1.05a.6.6 0 0 1-.8-.55v-.5a.8.8 0 0 1 .3-.65L10.25 18v-3.75L3.7 16.05a.75.75 0 0 1-.95-.7v-.75a1.2 1.2 0 0 1 .6-1.05l6.9-4.05V5.25c0-1.3.65-2.5 1.75-2.5z' transform='rotate(45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75c1.1 0 1.75 1.2 1.75 2.5V9.5l6.9 4.05a1.2 1.2 0 0 1 .6 1.05v.75a.75.75 0 0 1-.95.7l-6.55-1.8V18l2.1 1.6a.8.8 0 0 1 .3.65v.5a.6.6 0 0 1-.8.55L12 20.25l-3.35 1.05a.6.6 0 0 1-.8-.55v-.5a.8.8 0 0 1 .3-.65L10.25 18v-3.75L3.7 16.05a.75.75 0 0 1-.95-.7v-.75a1.2 1.2 0 0 1 .6-1.05l6.9-4.05V5.25c0-1.3.65-2.5 1.75-2.5z' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c1.1 0 1.75 1.2 1.75 2.5V9.5l6.9 4.05a1.2 1.2 0 0 1 .6 1.05v.75a.75.75 0 0 1-.95.7l-6.55-1.8V18l2.1 1.6a.8.8 0 0 1 .3.65v.5a.6.6 0 0 1-.8.55L12 20.25l-3.35 1.05a.6.6 0 0 1-.8-.55v-.5a.8.8 0 0 1 .3-.65L10.25 18v-3.75L3.7 16.05a.75.75 0 0 1-.95-.7v-.75a1.2 1.2 0 0 1 .6-1.05l6.9-4.05V5.25c0-1.3.65-2.5 1.75-2.5z' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
