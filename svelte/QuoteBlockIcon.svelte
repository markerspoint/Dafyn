<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='3.76' height='18.25' rx='1.88'/><path d='M10.93 5.56H21.12M10.93 12H21.12M10.93 18.44H17.37'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='3.5' height='17' rx='1.75'/><rect x='11' y='5.25' width='9.5' height='1.5' rx='0.75'/><rect x='11' y='11.25' width='9.5' height='1.5' rx='0.75'/><rect x='11' y='17.25' width='6' height='1.5' rx='0.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='2.88' width='3.76' height='18.25' rx='1.88'/><rect x='10.93' y='4.75' width='10.2' height='1.61' rx='0.81'/><rect x='10.93' y='11.19' width='10.2' height='1.61' rx='0.81'/><rect x='10.93' y='17.64' width='6.44' height='1.61' rx='0.81'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='3.76' height='18.25' rx='1.88'/><path d='M10.93 5.56H21.12M10.93 12H21.12M10.93 18.44H17.37'/></g>", "color": "<g fill=\"#fdba74\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='3.5' height='17' rx='1.75'/><rect x='11' y='5.25' width='9.5' height='1.5' rx='0.75'/><rect x='11' y='11.25' width='9.5' height='1.5' rx='0.75'/><rect x='11' y='17.25' width='6' height='1.5' rx='0.75'/></g><g fill=\"#f97316\" stroke=\"none\"><path d='M11.8 4.2H19.8Q20.1 4.2 20.4 4.4Q20.7 4.5 21 4.8Q21.2 5 21.4 5.3Q21.5 5.6 21.5 6Q21.5 6.4 21.4 6.7Q21.2 7 21 7.2Q20.7 7.5 20.4 7.6Q20.1 7.8 19.8 7.8H11.8Q11.4 7.8 11.1 7.6Q10.8 7.5 10.5 7.2Q10.3 7 10.1 6.7Q10 6.4 10 6Q10 5.6 10.1 5.3Q10.3 5 10.5 4.8Q10.8 4.5 11.1 4.4Q11.4 4.2 11.8 4.2Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
