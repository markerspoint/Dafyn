<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15' cy='4.25' r='2.25'/><rect x='10.25' y='7.75' width='3.5' height='7.5' rx='1.75' transform='rotate(30 12 11.5)'/><path d='M12.75 8.25 9.5 8.5 7.5 11M14.5 10.25l2 2.5 3-.5M10 15l-2 3.25H4M11.25 15.5l3 1.75-.5 3.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15' cy='4.25' r='2.25'/><rect x='10.25' y='7.75' width='3.5' height='7.5' rx='1.75' transform='rotate(30 12 11.5)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 8.25 9.5 8.5 7.5 11M14.5 10.25l2 2.5 3-.5M10 15l-2 3.25H4M11.25 15.5l3 1.75-.5 3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='15' cy='4.25' r='2.25'/><rect x='10.25' y='7.75' width='3.5' height='7.5' rx='1.75' transform='rotate(30 12 11.5)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15' cy='4.25' r='2.25'/><rect x='10.25' y='7.75' width='3.5' height='7.5' rx='1.75' transform='rotate(30 12 11.5)'/><path d='M12.75 8.25 9.5 8.5 7.5 11M14.5 10.25l2 2.5 3-.5M10 15l-2 3.25H4M11.25 15.5l3 1.75-.5 3.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
