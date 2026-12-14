<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 3.75 14.75 14.75M17.25 17.25l2.75 2.75M20.25 3.75 9.25 14.75M6.75 17.25 4 20'/><ellipse cx='16' cy='16' rx='3.25' ry='1.75' transform='rotate(-45 16 16)'/><ellipse cx='8' cy='16' rx='3.25' ry='1.75' transform='rotate(45 8 16)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='16' cy='16' rx='3.25' ry='1.75' transform='rotate(-45 16 16)'/><ellipse cx='8' cy='16' rx='3.25' ry='1.75' transform='rotate(45 8 16)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 3.75 14.75 14.75M17.25 17.25l2.75 2.75M20.25 3.75 9.25 14.75M6.75 17.25 4 20'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><ellipse cx='16' cy='16' rx='3.25' ry='1.75' transform='rotate(-45 16 16)'/><ellipse cx='8' cy='16' rx='3.25' ry='1.75' transform='rotate(45 8 16)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 3.75 14.75 14.75M17.25 17.25l2.75 2.75M20.25 3.75 9.25 14.75M6.75 17.25 4 20'/><ellipse cx='16' cy='16' rx='3.25' ry='1.75' transform='rotate(-45 16 16)'/><ellipse cx='8' cy='16' rx='3.25' ry='1.75' transform='rotate(45 8 16)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
