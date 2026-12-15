<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.58' r='2.15'/><circle cx='12' cy='16.03' r='4.03'/><path d='M12 3.14v4.29'/><path d='M8.51 13.88 6.1 10.39 3.14 11.46M7.97 16.03H4.49L2.88 17.9M8.51 18.17 6.1 20.86M15.49 13.88l2.42 -3.49 2.95 1.07M16.03 16.03H19.51l1.61 1.88M15.49 18.17l2.42 2.68'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.75' r='2'/><circle cx='12' cy='15.75' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.75v4' stroke-width='1.5'/><path d='M8.75 13.75 6.5 10.5 3.75 11.5M8.25 15.75H5L3.5 17.5M8.75 17.75 6.5 20.25M15.25 13.75l2.25 -3.25 2.75 1M15.75 15.75H19l1.5 1.75M15.25 17.75l2.25 2.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='9.58' r='2.15'/><circle cx='12' cy='16.03' r='4.03'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.58' r='2.15'/><circle cx='12' cy='16.03' r='4.03'/><path d='M12 3.14v4.29'/><path d='M8.51 13.88 6.1 10.39 3.14 11.46M7.97 16.03H4.49L2.88 17.9M8.51 18.17 6.1 20.86M15.49 13.88l2.42 -3.49 2.95 1.07M16.03 16.03H19.51l1.61 1.88M15.49 18.17l2.42 2.68'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.75' r='2'/><circle cx='12' cy='15.75' r='3.75'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.75v4' stroke-width='1.5'/><path d='M8.75 13.75 6.5 10.5 3.75 11.5M8.25 15.75H5L3.5 17.5M8.75 17.75 6.5 20.25M15.25 13.75l2.25 -3.25 2.75 1M15.75 15.75H19l1.5 1.75M15.25 17.75l2.25 2.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
