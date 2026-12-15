<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='3' width='7' height='5.25' rx='2'/><rect x='3' y='15.75' width='7' height='5.25' rx='2'/><rect x='14' y='15.75' width='7' height='5.25' rx='2'/><path d='M12 8.25v3.5M6.5 15.75v-1.75a2.25 2.25 0 0 1 2.25-2.25h6.5A2.25 2.25 0 0 1 17.5 14v1.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='3' width='7' height='5.25' rx='2'/><rect x='3' y='15.75' width='7' height='5.25' rx='2'/><rect x='14' y='15.75' width='7' height='5.25' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25v3.5M6.5 15.75v-1.75a2.25 2.25 0 0 1 2.25-2.25h6.5A2.25 2.25 0 0 1 17.5 14v1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.5' y='3' width='7' height='5.25' rx='2'/><rect x='3' y='15.75' width='7' height='5.25' rx='2'/><rect x='14' y='15.75' width='7' height='5.25' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='3' width='7' height='5.25' rx='2'/><rect x='3' y='15.75' width='7' height='5.25' rx='2'/><rect x='14' y='15.75' width='7' height='5.25' rx='2'/><path d='M12 8.25v3.5M6.5 15.75v-1.75a2.25 2.25 0 0 1 2.25-2.25h6.5A2.25 2.25 0 0 1 17.5 14v1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
