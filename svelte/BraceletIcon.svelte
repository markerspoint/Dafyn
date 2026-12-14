<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5' r='2'/><circle cx='18.06' cy='8.5' r='2'/><circle cx='18.06' cy='15.5' r='2'/><circle cx='12' cy='19' r='2'/><circle cx='5.94' cy='15.5' r='2'/><circle cx='5.94' cy='8.5' r='2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5' r='2'/><circle cx='18.06' cy='8.5' r='2'/><circle cx='18.06' cy='15.5' r='2'/><circle cx='12' cy='19' r='2'/><circle cx='5.94' cy='15.5' r='2'/><circle cx='5.94' cy='8.5' r='2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='5' r='2'/><circle cx='18.06' cy='8.5' r='2'/><circle cx='18.06' cy='15.5' r='2'/><circle cx='12' cy='19' r='2'/><circle cx='5.94' cy='15.5' r='2'/><circle cx='5.94' cy='8.5' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5' r='2'/><circle cx='18.06' cy='8.5' r='2'/><circle cx='18.06' cy='15.5' r='2'/><circle cx='12' cy='19' r='2'/><circle cx='5.94' cy='15.5' r='2'/><circle cx='5.94' cy='8.5' r='2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
