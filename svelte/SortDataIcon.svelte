<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='12.27' y='3.41' width='8.59' height='3.22' rx='1.61'/><rect x='12.27' y='10.39' width='5.9' height='3.22' rx='1.61'/><rect x='12.27' y='17.37' width='3.22' height='3.22' rx='1.61'/><path d='M6.1 3.41v16.64M2.88 17.1l3.22 3.22 3.22 -3.22'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='12.25' y='4' width='8' height='3' rx='1.5'/><rect x='12.25' y='10.5' width='5.5' height='3' rx='1.5'/><rect x='12.25' y='17' width='3' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 4v15.5M3.5 16.75l3 3 3-3' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='12.27' y='3.41' width='8.59' height='3.22' rx='1.61'/><rect x='12.27' y='10.39' width='5.9' height='3.22' rx='1.61'/><rect x='12.27' y='17.37' width='3.22' height='3.22' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='12.27' y='3.41' width='8.59' height='3.22' rx='1.61'/><rect x='12.27' y='10.39' width='5.9' height='3.22' rx='1.61'/><rect x='12.27' y='17.37' width='3.22' height='3.22' rx='1.61'/><path d='M6.1 3.41v16.64M2.88 17.1l3.22 3.22 3.22 -3.22'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='12.25' y='4' width='8' height='3' rx='1.5'/><rect x='12.25' y='10.5' width='5.5' height='3' rx='1.5'/><rect x='12.25' y='17' width='3' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 4v15.5M3.5 16.75l3 3 3-3' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
