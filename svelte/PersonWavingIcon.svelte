<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10' cy='4.75' r='2.25'/><rect x='7.5' y='9' width='5' height='6.75' rx='2.5'/><path d='M7.75 10.5 5.5 15M12.25 10.25l3.75-2.5.75-4.25M8.75 15.75v5M11.25 15.75v5'/><path d='M19.25 3.5c1 .75 1.75 2 1.75 3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10' cy='4.75' r='2.25'/><rect x='7.5' y='9' width='5' height='6.75' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 10.5 5.5 15M12.25 10.25l3.75-2.5.75-4.25M8.75 15.75v5M11.25 15.75v5'/><path d='M19.25 3.5c1 .75 1.75 2 1.75 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='10' cy='4.75' r='2.25'/><rect x='7.5' y='9' width='5' height='6.75' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10' cy='4.75' r='2.25'/><rect x='7.5' y='9' width='5' height='6.75' rx='2.5'/><path d='M7.75 10.5 5.5 15M12.25 10.25l3.75-2.5.75-4.25M8.75 15.75v5M11.25 15.75v5'/><path d='M19.25 3.5c1 .75 1.75 2 1.75 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
