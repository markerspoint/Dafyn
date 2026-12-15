<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 10a5 5 0 0 1 10 0z' transform='rotate(-30 16.5 10)'/><rect x='3' y='18.5' width='12' height='3' rx='1.5'/><circle cx='5' cy='11.5' r='1.75'/><path d='M9 18.5 5.9 13.1M6.5 10.5l7.5-4.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 10a5 5 0 0 1 10 0z' transform='rotate(-30 16.5 10)'/><rect x='3' y='18.5' width='12' height='3' rx='1.5'/><circle cx='5' cy='11.5' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 18.5 5.9 13.1M6.5 10.5l7.5-4.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.5 10a5 5 0 0 1 10 0z' transform='rotate(-30 16.5 10)'/><rect x='3' y='18.5' width='12' height='3' rx='1.5'/><circle cx='5' cy='11.5' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 10a5 5 0 0 1 10 0z' transform='rotate(-30 16.5 10)'/><rect x='3' y='18.5' width='12' height='3' rx='1.5'/><circle cx='5' cy='11.5' r='1.75'/><path d='M9 18.5 5.9 13.1M6.5 10.5l7.5-4.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
