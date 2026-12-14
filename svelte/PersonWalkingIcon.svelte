<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='13.5' cy='4.25' r='2.25'/><rect x='10.25' y='8.25' width='3.5' height='7' rx='1.75' transform='rotate(12 12 11.75)'/><path d='M10 9.5l-3 3.25M13.75 9.75l2.5 2.75 2.25.5M10.75 15.25l-1.5 2.5-2.75 2.75M12.25 15.25l2.25 2.25.5 3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='13.5' cy='4.25' r='2.25'/><rect x='10.25' y='8.25' width='3.5' height='7' rx='1.75' transform='rotate(12 12 11.75)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 9.5l-3 3.25M13.75 9.75l2.5 2.75 2.25.5M10.75 15.25l-1.5 2.5-2.75 2.75M12.25 15.25l2.25 2.25.5 3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='13.5' cy='4.25' r='2.25'/><rect x='10.25' y='8.25' width='3.5' height='7' rx='1.75' transform='rotate(12 12 11.75)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='13.5' cy='4.25' r='2.25'/><rect x='10.25' y='8.25' width='3.5' height='7' rx='1.75' transform='rotate(12 12 11.75)'/><path d='M10 9.5l-3 3.25M13.75 9.75l2.5 2.75 2.25.5M10.75 15.25l-1.5 2.5-2.75 2.75M12.25 15.25l2.25 2.25.5 3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
