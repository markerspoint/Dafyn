<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.05' y='1.73' width='5.9' height='6.98' rx='2.95' transform='rotate(45 11 13)'/><rect x='5.9' y='8.7' width='10.2' height='2.95' rx='1.48' transform='rotate(45 11 13)'/><path d='M9.12 11.66v7.25l1.88 3.76 1.88 -3.76v-7.25' transform='rotate(45 11 13)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.32' y='2.43' width='5.5' height='6.5' rx='2.75' transform='rotate(45 11.07 12.93)'/><rect x='6.32' y='8.93' width='9.5' height='2.75' rx='1.38' transform='rotate(45 11.07 12.93)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.32 11.68v6.75l1.75 3.5 1.75 -3.5v-6.75' transform='rotate(45 11.07 12.93)' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.05' y='1.73' width='5.9' height='6.98' rx='2.95' transform='rotate(45 11 13)'/><rect x='5.9' y='8.7' width='10.2' height='2.95' rx='1.48' transform='rotate(45 11 13)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.05' y='1.73' width='5.9' height='6.98' rx='2.95' transform='rotate(45 11 13)'/><rect x='5.9' y='8.7' width='10.2' height='2.95' rx='1.48' transform='rotate(45 11 13)'/><path d='M9.12 11.66v7.25l1.88 3.76 1.88 -3.76v-7.25' transform='rotate(45 11 13)'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.32' y='2.43' width='5.5' height='6.5' rx='2.75' transform='rotate(45 11.07 12.93)'/><rect x='6.32' y='8.93' width='9.5' height='2.75' rx='1.38' transform='rotate(45 11.07 12.93)'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.32 11.68v6.75l1.75 3.5 1.75 -3.5v-6.75' transform='rotate(45 11.07 12.93)' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
