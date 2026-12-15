<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='2.75' width='7' height='5' rx='2'/><rect x='2.75' y='16.25' width='6.5' height='5' rx='2'/><rect x='14.75' y='16.25' width='6.5' height='5' rx='2'/><path d='M12 7.75V12M6 16.25v-1.75a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='2.75' width='7' height='5' rx='2'/><rect x='2.75' y='16.25' width='6.5' height='5' rx='2'/><rect x='14.75' y='16.25' width='6.5' height='5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.75V12M6 16.25v-1.75a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.5' y='2.75' width='7' height='5' rx='2'/><rect x='2.75' y='16.25' width='6.5' height='5' rx='2'/><rect x='14.75' y='16.25' width='6.5' height='5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='2.75' width='7' height='5' rx='2'/><rect x='2.75' y='16.25' width='6.5' height='5' rx='2'/><rect x='14.75' y='16.25' width='6.5' height='5' rx='2'/><path d='M12 7.75V12M6 16.25v-1.75a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
