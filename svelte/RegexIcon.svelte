<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='15' width='5.5' height='5.5' rx='1.75'/><path d='M15.5 3.75v8.5M11.75 5.9l7.5 4.2M19.25 5.9l-7.5 4.2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='15' width='5.5' height='5.5' rx='1.75'/><path d='M15.5 3.75v8.5M11.75 5.9l7.5 4.2M19.25 5.9l-7.5 4.2' fill='none' stroke-width='2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.75' y='15' width='5.5' height='5.5' rx='1.75'/><path d='M15.5 3.75v8.5M11.75 5.9l7.5 4.2M19.25 5.9l-7.5 4.2' fill='none' stroke-width='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='15' width='5.5' height='5.5' rx='1.75'/><path d='M15.5 3.75v8.5M11.75 5.9l7.5 4.2M19.25 5.9l-7.5 4.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
