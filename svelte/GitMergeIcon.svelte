<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='6.75' cy='18.25' r='2.5'/><circle cx='17.25' cy='15' r='2.5'/><path d='M6.75 8.25v7.5M6.75 8.25c0 4 2.75 6.75 7.75 6.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='6.75' cy='18.25' r='2.5'/><circle cx='17.25' cy='15' r='2.5'/><path d='M6.75 8.25v7.5M6.75 8.25c0 4 2.75 6.75 7.75 6.75' fill='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='6.75' cy='18.25' r='2.5'/><circle cx='17.25' cy='15' r='2.5'/><path d='M6.75 8.25v7.5M6.75 8.25c0 4 2.75 6.75 7.75 6.75' fill='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='6.75' cy='18.25' r='2.5'/><circle cx='17.25' cy='15' r='2.5'/><path d='M6.75 8.25v7.5M6.75 8.25c0 4 2.75 6.75 7.75 6.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
