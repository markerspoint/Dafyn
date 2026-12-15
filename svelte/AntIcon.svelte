<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.25' cy='9.75' r='2.5'/><ellipse cx='10.75' cy='12' rx='2' ry='1.75'/><ellipse cx='17.25' cy='12.75' rx='3.75' ry='3.5'/><path d='M10 13.75 7.75 18.75M11.75 13.75l2 5M4.75 7.25 3.75 3.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.25' cy='9.75' r='2.5'/><ellipse cx='10.75' cy='12' rx='2' ry='1.75'/><ellipse cx='17.25' cy='12.75' rx='3.75' ry='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 13.75 7.75 18.75M11.75 13.75l2 5M4.75 7.25 3.75 3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='5.25' cy='9.75' r='2.5'/><ellipse cx='10.75' cy='12' rx='2' ry='1.75'/><ellipse cx='17.25' cy='12.75' rx='3.75' ry='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.25' cy='9.75' r='2.5'/><ellipse cx='10.75' cy='12' rx='2' ry='1.75'/><ellipse cx='17.25' cy='12.75' rx='3.75' ry='3.5'/><path d='M10 13.75 7.75 18.75M11.75 13.75l2 5M4.75 7.25 3.75 3.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
