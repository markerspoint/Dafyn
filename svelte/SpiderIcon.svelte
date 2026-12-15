<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.75' r='2'/><circle cx='12' cy='14.75' r='3.75'/><path d='M12 2.75v4'/><path d='M8.75 12.75 6.5 9.5 3.75 10.5M8.25 14.75H5L3.5 16.5M8.75 16.75 6.5 19.25M15.25 12.75l2.25-3.25 2.75 1M15.75 14.75H19l1.5 1.75M15.25 16.75l2.25 2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.75' r='2'/><circle cx='12' cy='14.75' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75v4'/><path d='M8.75 12.75 6.5 9.5 3.75 10.5M8.25 14.75H5L3.5 16.5M8.75 16.75 6.5 19.25M15.25 12.75l2.25-3.25 2.75 1M15.75 14.75H19l1.5 1.75M15.25 16.75l2.25 2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='8.75' r='2'/><circle cx='12' cy='14.75' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.75' r='2'/><circle cx='12' cy='14.75' r='3.75'/><path d='M12 2.75v4'/><path d='M8.75 12.75 6.5 9.5 3.75 10.5M8.25 14.75H5L3.5 16.5M8.75 16.75 6.5 19.25M15.25 12.75l2.25-3.25 2.75 1M15.75 14.75H19l1.5 1.75M15.25 16.75l2.25 2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
