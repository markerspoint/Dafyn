<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3' width='3.5' height='9' rx='1.75' transform='rotate(-40 6.75 7.5)'/><rect x='3' y='18.5' width='18' height='2.5' rx='1.25'/><path d='M9.5 10.25c2 .25 3.75 2 4.5 4.25l.5 1.75'/><path d='M17 14.75l2-2M18 17.25h2.75M11.75 15.75l-1.75-1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3' width='3.5' height='9' rx='1.75' transform='rotate(-40 6.75 7.5)'/><rect x='3' y='18.5' width='18' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 10.25c2 .25 3.75 2 4.5 4.25l.5 1.75'/><path d='M17 14.75l2-2M18 17.25h2.75M11.75 15.75l-1.75-1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5' y='3' width='3.5' height='9' rx='1.75' transform='rotate(-40 6.75 7.5)'/><rect x='3' y='18.5' width='18' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3' width='3.5' height='9' rx='1.75' transform='rotate(-40 6.75 7.5)'/><rect x='3' y='18.5' width='18' height='2.5' rx='1.25'/><path d='M9.5 10.25c2 .25 3.75 2 4.5 4.25l.5 1.75'/><path d='M17 14.75l2-2M18 17.25h2.75M11.75 15.75l-1.75-1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
