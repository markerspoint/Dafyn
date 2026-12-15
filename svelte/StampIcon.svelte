<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.2' y='2.88' width='7.6' height='6.59' rx='3.3'/><path d='M10.23 9.47v2.79M13.77 9.47v2.79'/><rect x='3.38' y='12.26' width='17.24' height='5.32' rx='2.53'/><path d='M5.41 21.12h13.18'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.46' y='3.5' width='7.08' height='6.14' rx='3.07'/><rect x='10.11' y='8.46' width='3.78' height='4.72' rx='0.94'/><rect x='3.97' y='12.24' width='16.06' height='4.96' rx='2.36'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 20.5h12.28' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.2' y='2.88' width='7.6' height='6.59' rx='3.3'/><rect x='9.97' y='8.2' width='4.06' height='5.07' rx='1.01'/><rect x='3.38' y='12.26' width='17.24' height='5.32' rx='2.53'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.2' y='2.88' width='7.6' height='6.59' rx='3.3'/><path d='M10.23 9.47v2.79M13.77 9.47v2.79'/><rect x='3.38' y='12.26' width='17.24' height='5.32' rx='2.53'/><path d='M5.41 21.12h13.18'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.46' y='3.5' width='7.08' height='6.14' rx='3.07'/><rect x='10.11' y='8.46' width='3.78' height='4.72' rx='0.94'/><rect x='3.97' y='12.24' width='16.06' height='4.96' rx='2.36'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 20.5h12.28' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
