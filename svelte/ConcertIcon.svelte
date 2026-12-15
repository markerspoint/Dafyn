<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3' width='19' height='3.5' rx='1.75'/><path d='M3.5 6.5H9.25C9.25 11 7.75 14.75 3.5 16.5z'/><path d='M20.5 6.5H14.75C14.75 11 16.25 14.75 20.5 16.5z'/><rect x='2.5' y='18.5' width='19' height='2.5' rx='1.25'/><ellipse cx='10.75' cy='14.5' rx='2.25' ry='1.75' transform='rotate(-20 10.75 14.5)'/><path d='M12.75 14V8.5l2 1.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3' width='19' height='3.5' rx='1.75'/><path d='M3.5 6.5H9.25C9.25 11 7.75 14.75 3.5 16.5z'/><path d='M20.5 6.5H14.75C14.75 11 16.25 14.75 20.5 16.5z'/><rect x='2.5' y='18.5' width='19' height='2.5' rx='1.25'/><ellipse cx='10.75' cy='14.5' rx='2.25' ry='1.75' transform='rotate(-20 10.75 14.5)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 14V8.5l2 1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='3' width='19' height='3.5' rx='1.75'/><path d='M3.5 6.5H9.25C9.25 11 7.75 14.75 3.5 16.5z'/><path d='M20.5 6.5H14.75C14.75 11 16.25 14.75 20.5 16.5z'/><rect x='2.5' y='18.5' width='19' height='2.5' rx='1.25'/><ellipse cx='10.75' cy='14.5' rx='2.25' ry='1.75' transform='rotate(-20 10.75 14.5)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3' width='19' height='3.5' rx='1.75'/><path d='M3.5 6.5H9.25C9.25 11 7.75 14.75 3.5 16.5z'/><path d='M20.5 6.5H14.75C14.75 11 16.25 14.75 20.5 16.5z'/><rect x='2.5' y='18.5' width='19' height='2.5' rx='1.25'/><ellipse cx='10.75' cy='14.5' rx='2.25' ry='1.75' transform='rotate(-20 10.75 14.5)'/><path d='M12.75 14V8.5l2 1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
