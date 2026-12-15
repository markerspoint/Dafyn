<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.09 3.26 10.48 16.95'/><rect x='2.88' y='16.95' width='8.62' height='3.8' rx='1.9'/><rect x='15.55' y='16.95' width='5.57' height='3.8' rx='1.77'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='16.61' width='8.03' height='3.54' rx='1.77'/><rect x='15.31' y='16.61' width='5.19' height='3.54' rx='1.65'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.67 3.86 10.58 16.61' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='16.95' width='8.62' height='3.8' rx='1.9'/><rect x='15.55' y='16.95' width='5.57' height='3.8' rx='1.77'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.09 3.26 10.48 16.95'/><rect x='2.88' y='16.95' width='8.62' height='3.8' rx='1.9'/><rect x='15.55' y='16.95' width='5.57' height='3.8' rx='1.77'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='16.61' width='8.03' height='3.54' rx='1.77'/><rect x='15.31' y='16.61' width='5.19' height='3.54' rx='1.65'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.67 3.86 10.58 16.61' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
