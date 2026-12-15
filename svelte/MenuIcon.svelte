<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 5.56h17.18M3.41 12h17.18M3.41 18.44h17.18'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='5.25' width='16' height='1.5' rx='0.75'/><rect x='4' y='11.25' width='16' height='1.5' rx='0.75'/><rect x='4' y='17.25' width='16' height='1.5' rx='0.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.41' y='4.75' width='17.18' height='1.61' rx='0.81'/><rect x='3.41' y='11.19' width='17.18' height='1.61' rx='0.81'/><rect x='3.41' y='17.64' width='17.18' height='1.61' rx='0.81'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 5.56h17.18M3.41 12h17.18M3.41 18.44h17.18'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='5.25' width='16' height='1.5' rx='0.75'/><rect x='4' y='11.25' width='16' height='1.5' rx='0.75'/><rect x='4' y='17.25' width='16' height='1.5' rx='0.75'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M4.8 4.2H19.2Q19.6 4.2 19.9 4.4Q20.2 4.5 20.5 4.8Q20.7 5 20.9 5.3Q21 5.6 21 6Q21 6.4 20.9 6.7Q20.7 7 20.5 7.2Q20.2 7.5 19.9 7.6Q19.6 7.8 19.2 7.8H4.8Q4.4 7.8 4.1 7.6Q3.8 7.5 3.5 7.2Q3.3 7 3.1 6.7Q3 6.4 3 6Q3 5.6 3.1 5.3Q3.3 5 3.5 4.8Q3.8 4.5 4.1 4.4Q4.4 4.2 4.8 4.2ZM4.8 10.2H19.2Q19.6 10.2 19.9 10.4Q20.2 10.5 20.5 10.8Q20.7 11 20.9 11.3Q21 11.6 21 12Q21 12.4 20.9 12.7Q20.7 13 20.5 13.2Q20.2 13.5 19.9 13.6Q19.6 13.8 19.2 13.8H4.8Q4.4 13.8 4.1 13.6Q3.8 13.5 3.5 13.2Q3.3 13 3.1 12.7Q3 12.4 3 12Q3 11.6 3.1 11.3Q3.3 11 3.5 10.8Q3.8 10.5 4.1 10.4Q4.4 10.2 4.8 10.2Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
