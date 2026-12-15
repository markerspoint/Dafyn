<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='7.78' height='10.2' rx='2.68'/><rect x='13.34' y='2.88' width='7.78' height='5.9' rx='2.68'/><rect x='13.34' y='10.93' width='7.78' height='10.2' rx='2.68'/><rect x='2.88' y='15.22' width='7.78' height='5.9' rx='2.68'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7.25' height='9.5' rx='2.5'/><rect x='13.25' y='3.5' width='7.25' height='5.5' rx='2.5'/><rect x='13.25' y='11' width='7.25' height='9.5' rx='2.5'/><rect x='3.5' y='15' width='7.25' height='5.5' rx='2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='2.88' width='7.78' height='10.2' rx='2.68'/><rect x='13.34' y='2.88' width='7.78' height='5.9' rx='2.68'/><rect x='13.34' y='10.93' width='7.78' height='10.2' rx='2.68'/><rect x='2.88' y='15.22' width='7.78' height='5.9' rx='2.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='7.78' height='10.2' rx='2.68'/><rect x='13.34' y='2.88' width='7.78' height='5.9' rx='2.68'/><rect x='13.34' y='10.93' width='7.78' height='10.2' rx='2.68'/><rect x='2.88' y='15.22' width='7.78' height='5.9' rx='2.68'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7.25' height='9.5' rx='2.5'/><rect x='13.25' y='3.5' width='7.25' height='5.5' rx='2.5'/><rect x='13.25' y='11' width='7.25' height='9.5' rx='2.5'/><rect x='3.5' y='15' width='7.25' height='5.5' rx='2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
