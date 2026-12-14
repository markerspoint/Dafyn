<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='4.6' rx='1.1' ry='2.1' transform='rotate(0 12 4.6)'/><ellipse cx='9.4' cy='9.25' rx='1.1' ry='2.1' transform='rotate(-35 9.4 9.25)'/><ellipse cx='14.6' cy='9.25' rx='1.1' ry='2.1' transform='rotate(35 14.6 9.25)'/><ellipse cx='9.4' cy='14.25' rx='1.1' ry='2.1' transform='rotate(-35 9.4 14.25)'/><ellipse cx='14.6' cy='14.25' rx='1.1' ry='2.1' transform='rotate(35 14.6 14.25)'/><path d='M12 21.25V8'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='4.6' rx='1.1' ry='2.1' transform='rotate(0 12 4.6)'/><ellipse cx='9.4' cy='9.25' rx='1.1' ry='2.1' transform='rotate(-35 9.4 9.25)'/><ellipse cx='14.6' cy='9.25' rx='1.1' ry='2.1' transform='rotate(35 14.6 9.25)'/><ellipse cx='9.4' cy='14.25' rx='1.1' ry='2.1' transform='rotate(-35 9.4 14.25)'/><ellipse cx='14.6' cy='14.25' rx='1.1' ry='2.1' transform='rotate(35 14.6 14.25)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 21.25V8'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><ellipse cx='12' cy='4.6' rx='1.1' ry='2.1' transform='rotate(0 12 4.6)'/><ellipse cx='9.4' cy='9.25' rx='1.1' ry='2.1' transform='rotate(-35 9.4 9.25)'/><ellipse cx='14.6' cy='9.25' rx='1.1' ry='2.1' transform='rotate(35 14.6 9.25)'/><ellipse cx='9.4' cy='14.25' rx='1.1' ry='2.1' transform='rotate(-35 9.4 14.25)'/><ellipse cx='14.6' cy='14.25' rx='1.1' ry='2.1' transform='rotate(35 14.6 14.25)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='4.6' rx='1.1' ry='2.1' transform='rotate(0 12 4.6)'/><ellipse cx='9.4' cy='9.25' rx='1.1' ry='2.1' transform='rotate(-35 9.4 9.25)'/><ellipse cx='14.6' cy='9.25' rx='1.1' ry='2.1' transform='rotate(35 14.6 9.25)'/><ellipse cx='9.4' cy='14.25' rx='1.1' ry='2.1' transform='rotate(-35 9.4 14.25)'/><ellipse cx='14.6' cy='14.25' rx='1.1' ry='2.1' transform='rotate(35 14.6 14.25)'/><path d='M12 21.25V8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
