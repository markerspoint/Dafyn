<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.44' cy='7.17' rx='2.95' ry='4.56' transform='rotate(-12 7.44 7.17)'/><ellipse cx='8.35' cy='15.49' rx='2.15' ry='1.72'/><ellipse cx='16.56' cy='10.93' rx='2.95' ry='4.56' transform='rotate(12 16.56 10.93)'/><ellipse cx='15.65' cy='19.25' rx='2.15' ry='1.72'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.75' cy='7.5' rx='2.75' ry='4.25' transform='rotate(-12 7.75 7.5)'/><ellipse cx='8.6' cy='15.25' rx='2' ry='1.6'/><ellipse cx='16.25' cy='11' rx='2.75' ry='4.25' transform='rotate(12 16.25 11)'/><ellipse cx='15.4' cy='18.75' rx='2' ry='1.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='7.44' cy='7.17' rx='2.95' ry='4.56' transform='rotate(-12 7.44 7.17)'/><ellipse cx='8.35' cy='15.49' rx='2.15' ry='1.72'/><ellipse cx='16.56' cy='10.93' rx='2.95' ry='4.56' transform='rotate(12 16.56 10.93)'/><ellipse cx='15.65' cy='19.25' rx='2.15' ry='1.72'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.44' cy='7.17' rx='2.95' ry='4.56' transform='rotate(-12 7.44 7.17)'/><ellipse cx='8.35' cy='15.49' rx='2.15' ry='1.72'/><ellipse cx='16.56' cy='10.93' rx='2.95' ry='4.56' transform='rotate(12 16.56 10.93)'/><ellipse cx='15.65' cy='19.25' rx='2.15' ry='1.72'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.75' cy='7.5' rx='2.75' ry='4.25' transform='rotate(-12 7.75 7.5)'/><ellipse cx='8.6' cy='15.25' rx='2' ry='1.6'/><ellipse cx='16.25' cy='11' rx='2.75' ry='4.25' transform='rotate(12 16.25 11)'/><ellipse cx='15.4' cy='18.75' rx='2' ry='1.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
