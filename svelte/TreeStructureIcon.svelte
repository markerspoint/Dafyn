<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.24' y='2.88' width='7.51' height='5.37' rx='2.15'/><rect x='2.88' y='15.76' width='7.51' height='5.37' rx='2.15'/><rect x='13.61' y='15.76' width='7.51' height='5.37' rx='2.15'/><path d='M12 8.24v3.76M6.63 15.76v-1.61a2.15 2.15 0 0 1 2.15 -2.15h6.44a2.15 2.15 0 0 1 2.15 2.15v1.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='3.5' width='7' height='5' rx='2'/><rect x='3.5' y='15.5' width='7' height='5' rx='2'/><rect x='13.5' y='15.5' width='7' height='5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.5v3.5M7 15.5v-1.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.24' y='2.88' width='7.51' height='5.37' rx='2.15'/><rect x='2.88' y='15.76' width='7.51' height='5.37' rx='2.15'/><rect x='13.61' y='15.76' width='7.51' height='5.37' rx='2.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.24' y='2.88' width='7.51' height='5.37' rx='2.15'/><rect x='2.88' y='15.76' width='7.51' height='5.37' rx='2.15'/><rect x='13.61' y='15.76' width='7.51' height='5.37' rx='2.15'/><path d='M12 8.24v3.76M6.63 15.76v-1.61a2.15 2.15 0 0 1 2.15 -2.15h6.44a2.15 2.15 0 0 1 2.15 2.15v1.61'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='3.5' width='7' height='5' rx='2'/><rect x='3.5' y='15.5' width='7' height='5' rx='2'/><rect x='13.5' y='15.5' width='7' height='5' rx='2'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.5v3.5M7 15.5v-1.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
