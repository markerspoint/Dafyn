<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.5c2 0 4.5 2.5 4.5 5a2.75 2.75 0 0 1-2.75 2.75c-.75 0-1.25-.25-1.75-.25s-1 .25-1.75.25A2.75 2.75 0 0 1 7.5 17.5c0-2.5 2.5-5 4.5-5z'/><ellipse cx='4.75' cy='11.25' rx='1.5' ry='2' transform='rotate(-25 4.75 11.25)'/><ellipse cx='8.75' cy='6' rx='1.6' ry='2.25'/><ellipse cx='15.25' cy='6' rx='1.6' ry='2.25'/><ellipse cx='19.25' cy='11.25' rx='1.5' ry='2' transform='rotate(25 19.25 11.25)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.5c2 0 4.5 2.5 4.5 5a2.75 2.75 0 0 1-2.75 2.75c-.75 0-1.25-.25-1.75-.25s-1 .25-1.75.25A2.75 2.75 0 0 1 7.5 17.5c0-2.5 2.5-5 4.5-5z'/><ellipse cx='4.75' cy='11.25' rx='1.5' ry='2' transform='rotate(-25 4.75 11.25)'/><ellipse cx='8.75' cy='6' rx='1.6' ry='2.25'/><ellipse cx='15.25' cy='6' rx='1.6' ry='2.25'/><ellipse cx='19.25' cy='11.25' rx='1.5' ry='2' transform='rotate(25 19.25 11.25)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 12.5c2 0 4.5 2.5 4.5 5a2.75 2.75 0 0 1-2.75 2.75c-.75 0-1.25-.25-1.75-.25s-1 .25-1.75.25A2.75 2.75 0 0 1 7.5 17.5c0-2.5 2.5-5 4.5-5z'/><ellipse cx='4.75' cy='11.25' rx='1.5' ry='2' transform='rotate(-25 4.75 11.25)'/><ellipse cx='8.75' cy='6' rx='1.6' ry='2.25'/><ellipse cx='15.25' cy='6' rx='1.6' ry='2.25'/><ellipse cx='19.25' cy='11.25' rx='1.5' ry='2' transform='rotate(25 19.25 11.25)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.5c2 0 4.5 2.5 4.5 5a2.75 2.75 0 0 1-2.75 2.75c-.75 0-1.25-.25-1.75-.25s-1 .25-1.75.25A2.75 2.75 0 0 1 7.5 17.5c0-2.5 2.5-5 4.5-5z'/><ellipse cx='4.75' cy='11.25' rx='1.5' ry='2' transform='rotate(-25 4.75 11.25)'/><ellipse cx='8.75' cy='6' rx='1.6' ry='2.25'/><ellipse cx='15.25' cy='6' rx='1.6' ry='2.25'/><ellipse cx='19.25' cy='11.25' rx='1.5' ry='2' transform='rotate(25 19.25 11.25)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
