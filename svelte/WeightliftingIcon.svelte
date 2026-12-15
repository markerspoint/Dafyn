<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.8' y='4.31' width='3.84' height='15.37' rx='1.92'/><rect x='15.36' y='4.31' width='3.84' height='15.37' rx='1.92'/><path d='M2.88 12h1.92M8.64 12h6.72M19.2 12h1.92'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='4.84' width='3.58' height='14.32' rx='1.79'/><rect x='15.13' y='4.84' width='3.58' height='14.32' rx='1.79'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12h1.79M8.87 12h6.26M18.71 12h1.79' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.8' y='4.31' width='3.84' height='15.37' rx='1.92'/><rect x='15.36' y='4.31' width='3.84' height='15.37' rx='1.92'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.8' y='4.31' width='3.84' height='15.37' rx='1.92'/><rect x='15.36' y='4.31' width='3.84' height='15.37' rx='1.92'/><path d='M2.88 12h1.92M8.64 12h6.72M19.2 12h1.92'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='4.84' width='3.58' height='14.32' rx='1.79'/><rect x='15.13' y='4.84' width='3.58' height='14.32' rx='1.79'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12h1.79M8.87 12h6.26M18.71 12h1.79' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='4.84' width='3.58' height='14.32' rx='1.79'/><rect x='15.13' y='4.84' width='3.58' height='14.32' rx='1.79'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12h1.79M8.87 12h6.26M18.71 12h1.79' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
