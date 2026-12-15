<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='7.78' height='10.74' rx='2.96'/><rect x='2.88' y='15.76' width='7.78' height='5.37' rx='2.14'/><rect x='13.34' y='2.88' width='7.78' height='5.37' rx='2.14'/><rect x='13.34' y='10.39' width='7.78' height='10.74' rx='2.96'/></g>", "solid": "<g transform=\"matrix(1.14 0 0 1.14 -1.71 -1.71)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='6.61' height='9.12' rx='2.51'/><rect x='4.25' y='15.19' width='6.61' height='4.56' rx='1.82'/><rect x='13.14' y='4.25' width='6.61' height='4.56' rx='1.82'/><rect x='13.14' y='10.63' width='6.61' height='9.12' rx='2.51'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='2.88' width='7.78' height='10.74' rx='2.96'/><rect x='2.88' y='15.76' width='7.78' height='5.37' rx='2.14'/><rect x='13.34' y='2.88' width='7.78' height='5.37' rx='2.14'/><rect x='13.34' y='10.39' width='7.78' height='10.74' rx='2.96'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='7.78' height='10.74' rx='2.96'/><rect x='2.88' y='15.76' width='7.78' height='5.37' rx='2.14'/><rect x='13.34' y='2.88' width='7.78' height='5.37' rx='2.14'/><rect x='13.34' y='10.39' width='7.78' height='10.74' rx='2.96'/></g>", "color": "<g transform=\"matrix(1.14 0 0 1.14 -1.71 -1.71)\"><g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='6.61' height='9.12' rx='2.51'/><rect x='4.25' y='15.19' width='6.61' height='4.56' rx='1.82'/><rect x='13.14' y='4.25' width='6.61' height='4.56' rx='1.82'/><rect x='13.14' y='10.63' width='6.61' height='9.12' rx='2.51'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
