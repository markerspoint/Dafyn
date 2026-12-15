<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.37' y='2.88' width='14.79' height='5.91' rx='2.47'/><rect x='10.77' y='13.73' width='2.96' height='7.4' rx='1.48'/><path d='M18.16 5.84h1.48a0.99 0.99 0 0 1 0.99 0.99v3.46a0.99 0.99 0 0 1 -0.99 0.99H13.23a0.99 0.99 0 0 0 -0.99 0.99V13.73'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.96' y='3.5' width='13.78' height='5.51' rx='2.3'/><rect x='10.85' y='13.61' width='2.76' height='6.89' rx='1.38'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.74 6.26h1.38a0.92 0.92 0 0 1 0.92 0.92v3.22a0.92 0.92 0 0 1 -0.92 0.92H13.15a0.92 0.92 0 0 0 -0.92 0.92V13.61' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.37' y='2.88' width='14.79' height='5.91' rx='2.47'/><rect x='10.77' y='13.73' width='2.96' height='7.4' rx='1.48'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.37' y='2.88' width='14.79' height='5.91' rx='2.47'/><rect x='10.77' y='13.73' width='2.96' height='7.4' rx='1.48'/><path d='M18.16 5.84h1.48a0.99 0.99 0 0 1 0.99 0.99v3.46a0.99 0.99 0 0 1 -0.99 0.99H13.23a0.99 0.99 0 0 0 -0.99 0.99V13.73'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.96' y='3.5' width='13.78' height='5.51' rx='2.3'/><rect x='10.85' y='13.61' width='2.76' height='6.89' rx='1.38'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.74 6.26h1.38a0.92 0.92 0 0 1 0.92 0.92v3.22a0.92 0.92 0 0 1 -0.92 0.92H13.15a0.92 0.92 0 0 0 -0.92 0.92V13.61' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
