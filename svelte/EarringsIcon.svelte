<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.17' cy='5.02' r='1.61'/><circle cx='16.83' cy='5.02' r='1.61'/><path d='M7.17 11.46l2.79 4.62a3.22 3.22 0 1 1 -5.58 0z'/><path d='M16.83 11.46l2.79 4.62a3.22 3.22 0 1 1 -5.58 0z'/><path d='M7.17 6.63v4.83M16.83 6.63v4.83'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='5.5' r='1.5'/><circle cx='16.5' cy='5.5' r='1.5'/><path d='M7.5 11.5l2.6 4.3a3 3 0 1 1-5.2 0z'/><path d='M16.5 11.5l2.6 4.3a3 3 0 1 1-5.2 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 7v4.5M16.5 7v4.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7.17' cy='5.02' r='1.61'/><circle cx='16.83' cy='5.02' r='1.61'/><path d='M7.17 11.46l2.79 4.62a3.22 3.22 0 1 1 -5.58 0z'/><path d='M16.83 11.46l2.79 4.62a3.22 3.22 0 1 1 -5.58 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.17' cy='5.02' r='1.61'/><circle cx='16.83' cy='5.02' r='1.61'/><path d='M7.17 11.46l2.79 4.62a3.22 3.22 0 1 1 -5.58 0z'/><path d='M16.83 11.46l2.79 4.62a3.22 3.22 0 1 1 -5.58 0z'/><path d='M7.17 6.63v4.83M16.83 6.63v4.83'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='5.5' r='1.5'/><circle cx='16.5' cy='5.5' r='1.5'/><path d='M7.5 11.5l2.6 4.3a3 3 0 1 1-5.2 0z'/><path d='M16.5 11.5l2.6 4.3a3 3 0 1 1-5.2 0z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 7v4.5M16.5 7v4.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
