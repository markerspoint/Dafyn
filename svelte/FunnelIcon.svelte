<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='3.38' width='18.25' height='3.55' rx='1.77'/><rect x='5.91' y='10.23' width='12.16' height='3.55' rx='1.77'/><rect x='8.96' y='17.07' width='6.09' height='3.55' rx='1.77'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.97' width='17' height='3.31' rx='1.65'/><rect x='6.33' y='10.35' width='11.33' height='3.31' rx='1.65'/><rect x='9.17' y='16.72' width='5.67' height='3.31' rx='1.65'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='3.38' width='18.25' height='3.55' rx='1.77'/><rect x='5.91' y='10.23' width='12.16' height='3.55' rx='1.77'/><rect x='8.96' y='17.07' width='6.09' height='3.55' rx='1.77'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='3.38' width='18.25' height='3.55' rx='1.77'/><rect x='5.91' y='10.23' width='12.16' height='3.55' rx='1.77'/><rect x='8.96' y='17.07' width='6.09' height='3.55' rx='1.77'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.97' width='17' height='3.31' rx='1.65'/><rect x='6.33' y='10.35' width='11.33' height='3.31' rx='1.65'/><rect x='9.17' y='16.72' width='5.67' height='3.31' rx='1.65'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
