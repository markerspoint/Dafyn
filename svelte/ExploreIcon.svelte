<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='16' r='4'/><circle cx='17.25' cy='16' r='4'/><path d='M3.95 13.15 4.8 7.1A2.75 2.75 0 0 1 7.5 4.75h.25A2.5 2.5 0 0 1 10.25 7.25v6.6'/><path d='M20.05 13.15 19.2 7.1A2.75 2.75 0 0 0 16.5 4.75h-.25A2.5 2.5 0 0 0 13.75 7.25v6.6'/><path d='M10.25 10.5h3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='16' r='4'/><circle cx='17.25' cy='16' r='4'/><path d='M3.95 13.15 4.8 7.1A2.75 2.75 0 0 1 7.5 4.75h.25A2.5 2.5 0 0 1 10.25 7.25v6.6L6.75 16z'/><path d='M20.05 13.15 19.2 7.1A2.75 2.75 0 0 0 16.5 4.75h-.25A2.5 2.5 0 0 0 13.75 7.25v6.6L17.25 16z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 10.5h3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='6.75' cy='16' r='4'/><circle cx='17.25' cy='16' r='4'/><path d='M3.95 13.15 4.8 7.1A2.75 2.75 0 0 1 7.5 4.75h.25A2.5 2.5 0 0 1 10.25 7.25v6.6L6.75 16z'/><path d='M20.05 13.15 19.2 7.1A2.75 2.75 0 0 0 16.5 4.75h-.25A2.5 2.5 0 0 0 13.75 7.25v6.6L17.25 16z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='16' r='4'/><circle cx='17.25' cy='16' r='4'/><path d='M3.95 13.15 4.8 7.1A2.75 2.75 0 0 1 7.5 4.75h.25A2.5 2.5 0 0 1 10.25 7.25v6.6'/><path d='M20.05 13.15 19.2 7.1A2.75 2.75 0 0 0 16.5 4.75h-.25A2.5 2.5 0 0 0 13.75 7.25v6.6'/><path d='M10.25 10.5h3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
