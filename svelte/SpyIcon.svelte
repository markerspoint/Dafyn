<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.17 10.2 7.53 5.28a1.82 1.82 0 0 1 2.33 -1.27l2.13 0.71 2.13 -0.71a1.82 1.82 0 0 1 2.33 1.27l1.37 4.92'/><path d='M2.88 10.2h18.25M10.99 16.79h2.03'/><circle cx='7.7' cy='16.79' r='3.3'/><circle cx='16.3' cy='16.79' r='3.3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.57 10.32 7.84 5.74a1.7 1.7 0 0 1 2.17 -1.18l1.98 0.66 1.98 -0.66a1.7 1.7 0 0 1 2.17 1.18l1.28 4.58z'/><circle cx='7.99' cy='16.46' r='3.07'/><circle cx='16.01' cy='16.46' r='3.07'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.32h17M11.06 16.46h1.89' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.17 10.2 7.53 5.28a1.82 1.82 0 0 1 2.33 -1.27l2.13 0.71 2.13 -0.71a1.82 1.82 0 0 1 2.33 1.27l1.37 4.92z'/><circle cx='7.7' cy='16.79' r='3.3'/><circle cx='16.3' cy='16.79' r='3.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.17 10.2 7.53 5.28a1.82 1.82 0 0 1 2.33 -1.27l2.13 0.71 2.13 -0.71a1.82 1.82 0 0 1 2.33 1.27l1.37 4.92'/><path d='M2.88 10.2h18.25M10.99 16.79h2.03'/><circle cx='7.7' cy='16.79' r='3.3'/><circle cx='16.3' cy='16.79' r='3.3'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.57 10.32 7.84 5.74a1.7 1.7 0 0 1 2.17 -1.18l1.98 0.66 1.98 -0.66a1.7 1.7 0 0 1 2.17 1.18l1.28 4.58z'/><circle cx='7.99' cy='16.46' r='3.07'/><circle cx='16.01' cy='16.46' r='3.07'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.32h17M11.06 16.46h1.89' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
