<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 20.59V16.83M9.13 20.59V12.54M14.87 20.59V8.24M20.59 20.59V3.41'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='16.5' width='1.5' height='3.5' rx='.75'/><rect x='8.58' y='12.5' width='1.5' height='7.5' rx='.75'/><rect x='13.92' y='8.5' width='1.5' height='11.5' rx='.75'/><rect x='19.25' y='4' width='1.5' height='16' rx='.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.61' y='16.83' width='1.61' height='3.76' rx='0.81'/><rect x='8.33' y='12.54' width='1.61' height='8.05' rx='0.81'/><rect x='14.06' y='8.24' width='1.61' height='12.35' rx='0.81'/><rect x='19.78' y='3.41' width='1.61' height='17.18' rx='0.81'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 20.59V16.83M9.13 20.59V12.54M14.87 20.59V8.24M20.59 20.59V3.41'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='16.5' width='1.5' height='3.5' rx='.75'/><rect x='8.58' y='12.5' width='1.5' height='7.5' rx='.75'/><rect x='13.92' y='8.5' width='1.5' height='11.5' rx='.75'/><rect x='19.25' y='4' width='1.5' height='16' rx='.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
