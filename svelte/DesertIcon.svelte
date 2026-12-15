<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 20.5V16.75H5A2.5 2.5 0 0 1 2.5 14.25V12.25a1.25 1.25 0 0 1 2.5 0v2h2.25V9.25a2.25 2.25 0 0 1 4.5 0V12.75h2.25v-2a1.25 1.25 0 0 1 2.5 0v2A2.5 2.5 0 0 1 14 15.25H11.75V20.5'/><circle cx='18.25' cy='5.75' r='2.75'/><path d='M2.5 20.5h19'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 20.5V16.75H5A2.5 2.5 0 0 1 2.5 14.25V12.25a1.25 1.25 0 0 1 2.5 0v2h2.25V9.25a2.25 2.25 0 0 1 4.5 0V12.75h2.25v-2a1.25 1.25 0 0 1 2.5 0v2A2.5 2.5 0 0 1 14 15.25H11.75V20.5z'/><circle cx='18.25' cy='5.75' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 20.5h19'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 20.5V16.75H5A2.5 2.5 0 0 1 2.5 14.25V12.25a1.25 1.25 0 0 1 2.5 0v2h2.25V9.25a2.25 2.25 0 0 1 4.5 0V12.75h2.25v-2a1.25 1.25 0 0 1 2.5 0v2A2.5 2.5 0 0 1 14 15.25H11.75V20.5z'/><circle cx='18.25' cy='5.75' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 20.5V16.75H5A2.5 2.5 0 0 1 2.5 14.25V12.25a1.25 1.25 0 0 1 2.5 0v2h2.25V9.25a2.25 2.25 0 0 1 4.5 0V12.75h2.25v-2a1.25 1.25 0 0 1 2.5 0v2A2.5 2.5 0 0 1 14 15.25H11.75V20.5'/><circle cx='18.25' cy='5.75' r='2.75'/><path d='M2.5 20.5h19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
