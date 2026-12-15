<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7.56' height='4.72' rx='1.89'/><rect x='11.53' y='9.88' width='8.97' height='4.49' rx='1.89'/><rect x='11.53' y='16.01' width='8.97' height='4.49' rx='1.89'/><path d='M7.04 8.22v8.03a1.89 1.89 0 0 0 1.89 1.89h2.6M7.04 10.35a1.89 1.89 0 0 0 1.89 1.89h2.6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7.56' height='4.72' rx='1.89'/><rect x='11.53' y='9.88' width='8.97' height='4.49' rx='1.89'/><rect x='11.53' y='16.01' width='8.97' height='4.49' rx='1.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.04 8.22v8.03a1.89 1.89 0 0 0 1.89 1.89h2.6M7.04 10.35a1.89 1.89 0 0 0 1.89 1.89h2.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.5' width='7.56' height='4.72' rx='1.89'/><rect x='11.53' y='9.88' width='8.97' height='4.49' rx='1.89'/><rect x='11.53' y='16.01' width='8.97' height='4.49' rx='1.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7.56' height='4.72' rx='1.89'/><rect x='11.53' y='9.88' width='8.97' height='4.49' rx='1.89'/><rect x='11.53' y='16.01' width='8.97' height='4.49' rx='1.89'/><path d='M7.04 8.22v8.03a1.89 1.89 0 0 0 1.89 1.89h2.6M7.04 10.35a1.89 1.89 0 0 0 1.89 1.89h2.6'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7.56' height='4.72' rx='1.89'/><rect x='11.53' y='9.88' width='8.97' height='4.49' rx='1.89'/><rect x='11.53' y='16.01' width='8.97' height='4.49' rx='1.89'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.04 8.22v8.03a1.89 1.89 0 0 0 1.89 1.89h2.6M7.04 10.35a1.89 1.89 0 0 0 1.89 1.89h2.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
