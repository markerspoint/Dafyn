<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.34 6.84 16.23 4.2l3.44 11.64-11.37 3.97z'/><circle cx='4.34' cy='6.84' r='1.32' fill='currentColor'/><circle cx='16.23' cy='4.2' r='1.32' fill='currentColor'/><circle cx='19.66' cy='15.83' r='1.32' fill='currentColor'/><circle cx='8.3' cy='19.79' r='1.32' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.86 7.19 15.94 4.73l3.2 10.84-10.59 3.7zM7.76 9.02l6.65 -1.48 1.92 6.5-6.36 2.22z' fill-rule='evenodd'/><circle cx='4.86' cy='7.19' r='1.72'/><circle cx='15.94' cy='4.73' r='1.72'/><circle cx='19.14' cy='15.57' r='1.72'/><circle cx='8.55' cy='19.26' r='1.72'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.34 6.84 16.23 4.2l3.44 11.64-11.37 3.97zM7.45 8.8l7.14 -1.59 2.06 6.98-6.83 2.38z' fill-rule='evenodd'/><circle cx='4.34' cy='6.84' r='1.85'/><circle cx='16.23' cy='4.2' r='1.85'/><circle cx='19.66' cy='15.83' r='1.85'/><circle cx='8.3' cy='19.79' r='1.85'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.34 6.84 16.23 4.2l3.44 11.64-11.37 3.97z'/><circle cx='4.34' cy='6.84' r='1.32' fill='currentColor'/><circle cx='16.23' cy='4.2' r='1.32' fill='currentColor'/><circle cx='19.66' cy='15.83' r='1.32' fill='currentColor'/><circle cx='8.3' cy='19.79' r='1.32' fill='currentColor'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.86 7.19 15.94 4.73l3.2 10.84-10.59 3.7zM7.76 9.02l6.65 -1.48 1.92 6.5-6.36 2.22z' fill-rule='evenodd'/><circle cx='4.86' cy='7.19' r='1.72'/><circle cx='15.94' cy='4.73' r='1.72'/><circle cx='19.14' cy='15.57' r='1.72'/><circle cx='8.55' cy='19.26' r='1.72'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
