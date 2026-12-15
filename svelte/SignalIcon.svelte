<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 20.59V16.83M9.13 20.59V12.54M14.87 20.59V8.24M20.59 20.59V3.41'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='16.5' width='1.5' height='3.5' rx='.75'/><rect x='8.58' y='12.5' width='1.5' height='7.5' rx='.75'/><rect x='13.92' y='8.5' width='1.5' height='11.5' rx='.75'/><rect x='19.25' y='4' width='1.5' height='16' rx='.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.61' y='16.83' width='1.61' height='3.76' rx='0.81'/><rect x='8.33' y='12.54' width='1.61' height='8.05' rx='0.81'/><rect x='14.06' y='8.24' width='1.61' height='12.35' rx='0.81'/><rect x='19.78' y='3.41' width='1.61' height='17.18' rx='0.81'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 20.59V16.83M9.13 20.59V12.54M14.87 20.59V8.24M20.59 20.59V3.41'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='16.5' width='1.5' height='3.5' rx='.75'/><rect x='8.58' y='12.5' width='1.5' height='7.5' rx='.75'/><rect x='13.92' y='8.5' width='1.5' height='11.5' rx='.75'/><rect x='19.25' y='4' width='1.5' height='16' rx='.75'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M20 3Q20.4 3 20.7 3.1Q21 3.3 21.2 3.5Q21.5 3.8 21.6 4.1Q21.8 4.4 21.8 4.8V19.2Q21.8 19.6 21.6 19.9Q21.5 20.2 21.2 20.5Q21 20.7 20.7 20.9Q20.4 21 20 21Q19.6 21 19.3 20.9Q19 20.7 18.8 20.5Q18.5 20.2 18.4 19.9Q18.2 19.6 18.2 19.2V4.8Q18.2 4.4 18.4 4.1Q18.5 3.8 18.8 3.5Q19 3.3 19.3 3.1Q19.6 3 20 3ZM14.7 7.5Q15 7.5 15.4 7.6Q15.7 7.8 15.9 8Q16.1 8.3 16.3 8.6Q16.4 8.9 16.4 9.2V19.2Q16.4 19.6 16.3 19.9Q16.1 20.2 15.9 20.5Q15.7 20.7 15.4 20.9Q15 21 14.7 21Q14.3 21 14 20.9Q13.7 20.7 13.4 20.5Q13.2 20.2 13.1 19.9Q12.9 19.6 12.9 19.2V9.2Q12.9 8.9 13.1 8.6Q13.2 8.3 13.4 8Q13.7 7.8 14 7.6Q14.3 7.5 14.7 7.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
