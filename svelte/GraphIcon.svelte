<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.83' cy='6.1' r='2.95'/><circle cx='18.17' cy='8.51' r='2.95'/><circle cx='9.32' cy='18.17' r='2.95'/><path d='M8.78 6.69l6.44 1.23M16.4 10.98l-5.31 4.72M6.69 8.94l1.77 6.39'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.25' cy='6.5' r='2.75'/><circle cx='17.75' cy='8.75' r='2.75'/><circle cx='9.5' cy='17.75' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 7.05l6 1.15M16.1 11.05l-4.95 4.4M7.05 9.15l1.65 5.95' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='5.83' cy='6.1' r='2.95'/><circle cx='18.17' cy='8.51' r='2.95'/><circle cx='9.32' cy='18.17' r='2.95'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.83' cy='6.1' r='2.95'/><circle cx='18.17' cy='8.51' r='2.95'/><circle cx='9.32' cy='18.17' r='2.95'/><path d='M8.78 6.69l6.44 1.23M16.4 10.98l-5.31 4.72M6.69 8.94l1.77 6.39'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.25' cy='6.5' r='2.75'/><circle cx='17.75' cy='8.75' r='2.75'/><circle cx='9.5' cy='17.75' r='2.75'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 7.05l6 1.15M16.1 11.05l-4.95 4.4M7.05 9.15l1.65 5.95' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
