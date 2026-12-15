<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.75' cy='7.5' rx='2.75' ry='4.25' transform='rotate(-12 7.75 7.5)'/><ellipse cx='8.6' cy='15.25' rx='2' ry='1.6'/><ellipse cx='16.25' cy='11' rx='2.75' ry='4.25' transform='rotate(12 16.25 11)'/><ellipse cx='15.4' cy='18.75' rx='2' ry='1.6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.75' cy='7.5' rx='2.75' ry='4.25' transform='rotate(-12 7.75 7.5)'/><ellipse cx='8.6' cy='15.25' rx='2' ry='1.6'/><ellipse cx='16.25' cy='11' rx='2.75' ry='4.25' transform='rotate(12 16.25 11)'/><ellipse cx='15.4' cy='18.75' rx='2' ry='1.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='7.75' cy='7.5' rx='2.75' ry='4.25' transform='rotate(-12 7.75 7.5)'/><ellipse cx='8.6' cy='15.25' rx='2' ry='1.6'/><ellipse cx='16.25' cy='11' rx='2.75' ry='4.25' transform='rotate(12 16.25 11)'/><ellipse cx='15.4' cy='18.75' rx='2' ry='1.6'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.75' cy='7.5' rx='2.75' ry='4.25' transform='rotate(-12 7.75 7.5)'/><ellipse cx='8.6' cy='15.25' rx='2' ry='1.6'/><ellipse cx='16.25' cy='11' rx='2.75' ry='4.25' transform='rotate(12 16.25 11)'/><ellipse cx='15.4' cy='18.75' rx='2' ry='1.6'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='7.75' cy='7.5' rx='2.75' ry='4.25' transform='rotate(-12 7.75 7.5)'/><ellipse cx='8.6' cy='15.25' rx='2' ry='1.6'/><ellipse cx='16.25' cy='11' rx='2.75' ry='4.25' transform='rotate(12 16.25 11)'/><ellipse cx='15.4' cy='18.75' rx='2' ry='1.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
