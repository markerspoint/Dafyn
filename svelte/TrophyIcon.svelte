<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 2.88h10.73v6.17a5.37 5.37 0 0 1 -10.73 0z'/><rect x='7.17' y='17.64' width='9.66' height='3.49' rx='1.61'/><path d='M6.63 4.75H5.02a1.88 1.88 0 0 0 -1.88 1.88v0.27a3.76 3.76 0 0 0 3.76 3.76M17.37 4.75h1.61a1.88 1.88 0 0 1 1.88 1.88v0.27a3.76 3.76 0 0 1 -3.76 3.76M12 14.42v3.22'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.5h10v5.75a5 5 0 0 1-10 0z'/><rect x='7.5' y='17.25' width='9' height='3.25' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 5.25H5.5a1.75 1.75 0 0 0-1.75 1.75v.25a3.5 3.5 0 0 0 3.5 3.5M17 5.25h1.5a1.75 1.75 0 0 1 1.75 1.75v.25a3.5 3.5 0 0 1-3.5 3.5M12 14.25v3' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.63 2.88h10.73v6.17a5.37 5.37 0 0 1 -10.73 0z'/><rect x='7.17' y='17.64' width='9.66' height='3.49' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 2.88h10.73v6.17a5.37 5.37 0 0 1 -10.73 0z'/><rect x='7.17' y='17.64' width='9.66' height='3.49' rx='1.61'/><path d='M6.63 4.75H5.02a1.88 1.88 0 0 0 -1.88 1.88v0.27a3.76 3.76 0 0 0 3.76 3.76M17.37 4.75h1.61a1.88 1.88 0 0 1 1.88 1.88v0.27a3.76 3.76 0 0 1 -3.76 3.76M12 14.42v3.22'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.5h10v5.75a5 5 0 0 1-10 0z'/><rect x='7.5' y='17.25' width='9' height='3.25' rx='1.5'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 5.25H5.5a1.75 1.75 0 0 0-1.75 1.75v.25a3.5 3.5 0 0 0 3.5 3.5M17 5.25h1.5a1.75 1.75 0 0 1 1.75 1.75v.25a3.5 3.5 0 0 1-3.5 3.5M12 14.25v3' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
