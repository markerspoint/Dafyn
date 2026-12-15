<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9' y='3.5' width='6' height='4.5' rx='1.75'/><rect x='3.25' y='16' width='4.5' height='4.5' rx='1.75'/><rect x='9.75' y='16' width='4.5' height='4.5' rx='1.75'/><rect x='16.25' y='16' width='4.5' height='4.5' rx='1.75'/><path d='M12 8v8M5.5 16v-1.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2V16'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9' y='3.5' width='6' height='4.5' rx='1.75'/><rect x='3.25' y='16' width='4.5' height='4.5' rx='1.75'/><rect x='9.75' y='16' width='4.5' height='4.5' rx='1.75'/><rect x='16.25' y='16' width='4.5' height='4.5' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8v8M5.5 16v-1.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2V16'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9' y='3.5' width='6' height='4.5' rx='1.75'/><rect x='3.25' y='16' width='4.5' height='4.5' rx='1.75'/><rect x='9.75' y='16' width='4.5' height='4.5' rx='1.75'/><rect x='16.25' y='16' width='4.5' height='4.5' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9' y='3.5' width='6' height='4.5' rx='1.75'/><rect x='3.25' y='16' width='4.5' height='4.5' rx='1.75'/><rect x='9.75' y='16' width='4.5' height='4.5' rx='1.75'/><rect x='16.25' y='16' width='4.5' height='4.5' rx='1.75'/><path d='M12 8v8M5.5 16v-1.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2V16'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
