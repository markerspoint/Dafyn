<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 7.6a1.5 1.5 0 0 1 1.1-1.8l2.4-.6 1.5 5.8-2.4.6a1.5 1.5 0 0 1-1.8-1.1z'/><circle cx='17.75' cy='11.5' r='2.5'/><path d='M5.5 8.25 19 4.75M18.5 5v4'/><path d='M8.75 21 12.5 7.25 16.25 21M3 21h18M6.25 11v10'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 7.6a1.5 1.5 0 0 1 1.1-1.8l2.4-.6 1.5 5.8-2.4.6a1.5 1.5 0 0 1-1.8-1.1z'/><circle cx='17.75' cy='11.5' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8.25 19 4.75M18.5 5v4'/><path d='M8.75 21 12.5 7.25 16.25 21M3 21h18M6.25 11v10'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 7.6a1.5 1.5 0 0 1 1.1-1.8l2.4-.6 1.5 5.8-2.4.6a1.5 1.5 0 0 1-1.8-1.1z'/><circle cx='17.75' cy='11.5' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 7.6a1.5 1.5 0 0 1 1.1-1.8l2.4-.6 1.5 5.8-2.4.6a1.5 1.5 0 0 1-1.8-1.1z'/><circle cx='17.75' cy='11.5' r='2.5'/><path d='M5.5 8.25 19 4.75M18.5 5v4'/><path d='M8.75 21 12.5 7.25 16.25 21M3 21h18M6.25 11v10'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
