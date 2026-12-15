<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='12' width='5' height='7' rx='2.25'/><rect x='16' y='12' width='5' height='7' rx='2.25'/><rect x='10.25' y='19' width='3.5' height='2.5' rx='1.25'/><path d='M4.75 13.5V12a7.25 7.25 0 0 1 14.5 0v1.5'/><path d='M5.5 19a2.25 2.25 0 0 0 2.25 2.25h2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='12' width='5' height='7' rx='2.25'/><rect x='16' y='12' width='5' height='7' rx='2.25'/><rect x='10.25' y='19' width='3.5' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 13.5V12a7.25 7.25 0 0 1 14.5 0v1.5'/><path d='M5.5 19a2.25 2.25 0 0 0 2.25 2.25h2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='12' width='5' height='7' rx='2.25'/><rect x='16' y='12' width='5' height='7' rx='2.25'/><rect x='10.25' y='19' width='3.5' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='12' width='5' height='7' rx='2.25'/><rect x='16' y='12' width='5' height='7' rx='2.25'/><rect x='10.25' y='19' width='3.5' height='2.5' rx='1.25'/><path d='M4.75 13.5V12a7.25 7.25 0 0 1 14.5 0v1.5'/><path d='M5.5 19a2.25 2.25 0 0 0 2.25 2.25h2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
