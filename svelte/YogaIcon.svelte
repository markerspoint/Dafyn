<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='4.75' r='2.25'/><rect x='10' y='8.75' width='4' height='7' rx='2'/><path d='M10.25 10 6 6M13.75 10 18 6'/><path d='M12 15.75v4.75M11.5 15.5 7.75 17.5l3.75 1.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='4.75' r='2.25'/><rect x='10' y='8.75' width='4' height='7' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 10 6 6M13.75 10 18 6'/><path d='M12 15.75v4.75M11.5 15.5 7.75 17.5l3.75 1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='4.75' r='2.25'/><rect x='10' y='8.75' width='4' height='7' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='4.75' r='2.25'/><rect x='10' y='8.75' width='4' height='7' rx='2'/><path d='M10.25 10 6 6M13.75 10 18 6'/><path d='M12 15.75v4.75M11.5 15.5 7.75 17.5l3.75 1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
