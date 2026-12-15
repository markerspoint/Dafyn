<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='12.54' width='5.37' height='8.59' rx='2.42'/><rect x='15.76' y='12.54' width='5.37' height='8.59' rx='2.42'/><path d='M2.88 15.76V12a9.12 9.12 0 0 1 18.25 0v3.76'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.5' width='5' height='8' rx='2.25'/><rect x='15.5' y='12.5' width='5' height='8' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.5V12a8.5 8.5 0 0 1 17 0v3.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='12.54' width='5.37' height='8.59' rx='2.42'/><rect x='15.76' y='12.54' width='5.37' height='8.59' rx='2.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='12.54' width='5.37' height='8.59' rx='2.42'/><rect x='15.76' y='12.54' width='5.37' height='8.59' rx='2.42'/><path d='M2.88 15.76V12a9.12 9.12 0 0 1 18.25 0v3.76'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.5' width='5' height='8' rx='2.25'/><rect x='15.5' y='12.5' width='5' height='8' rx='2.25'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.5V12a8.5 8.5 0 0 1 17 0v3.5' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.5' width='5' height='8' rx='2.25'/><rect x='15.5' y='12.5' width='5' height='8' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.5V12a8.5 8.5 0 0 1 17 0v3.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
