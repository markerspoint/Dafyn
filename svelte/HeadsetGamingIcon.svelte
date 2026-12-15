<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10.94' width='4.72' height='6.61' rx='2.12'/><rect x='15.78' y='10.94' width='4.72' height='6.61' rx='2.12'/><rect x='10.35' y='17.55' width='3.31' height='2.36' rx='1.18'/><path d='M5.15 12.36V10.94a6.85 6.85 0 0 1 13.69 0v1.42'/><path d='M5.86 17.55a2.12 2.12 0 0 0 2.12 2.12h2.36'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10.94' width='4.72' height='6.61' rx='2.12'/><rect x='15.78' y='10.94' width='4.72' height='6.61' rx='2.12'/><rect x='10.35' y='17.55' width='3.31' height='2.36' rx='1.18'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.15 12.36V10.94a6.85 6.85 0 0 1 13.69 0v1.42'/><path d='M5.86 17.55a2.12 2.12 0 0 0 2.12 2.12h2.36'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='10.94' width='4.72' height='6.61' rx='2.12'/><rect x='15.78' y='10.94' width='4.72' height='6.61' rx='2.12'/><rect x='10.35' y='17.55' width='3.31' height='2.36' rx='1.18'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10.94' width='4.72' height='6.61' rx='2.12'/><rect x='15.78' y='10.94' width='4.72' height='6.61' rx='2.12'/><rect x='10.35' y='17.55' width='3.31' height='2.36' rx='1.18'/><path d='M5.15 12.36V10.94a6.85 6.85 0 0 1 13.69 0v1.42'/><path d='M5.86 17.55a2.12 2.12 0 0 0 2.12 2.12h2.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
