<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='9.85' width='4.29' height='11.27' rx='1.61'/><rect x='9.85' y='13.07' width='4.29' height='8.05' rx='1.61'/><rect x='16.83' y='16.29' width='4.29' height='4.83' rx='1.61'/><path d='M3.14 2.88 8.78 7.97l3.22 -2.68 7.78 6.17M15.49 11.46h4.29v-4.29'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10' width='4' height='10.5' rx='1.5'/><rect x='10' y='13' width='4' height='7.5' rx='1.5'/><rect x='16.5' y='16' width='4' height='4.5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 3.5 9 8.25l3-2.5 7.25 5.75M15.25 11.5h4v-4' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='9.85' width='4.29' height='11.27' rx='1.61'/><rect x='9.85' y='13.07' width='4.29' height='8.05' rx='1.61'/><rect x='16.83' y='16.29' width='4.29' height='4.83' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='9.85' width='4.29' height='11.27' rx='1.61'/><rect x='9.85' y='13.07' width='4.29' height='8.05' rx='1.61'/><rect x='16.83' y='16.29' width='4.29' height='4.83' rx='1.61'/><path d='M3.14 2.88 8.78 7.97l3.22 -2.68 7.78 6.17M15.49 11.46h4.29v-4.29'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='10' width='4' height='10.5' rx='1.5'/><rect x='10' y='13' width='4' height='7.5' rx='1.5'/><rect x='16.5' y='16' width='4' height='4.5' rx='1.5'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 3.5 9 8.25l3-2.5 7.25 5.75M15.25 11.5h4v-4' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
