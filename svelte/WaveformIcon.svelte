<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 10.39v3.22M7.44 6.63v10.73M12 2.88v18.25M16.56 7.17v9.66M21.12 10.39v3.22'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='10' width='1.5' height='4' rx='.75'/><rect x='7.0' y='6.5' width='1.5' height='11' rx='.75'/><rect x='11.25' y='3' width='1.5' height='18' rx='.75'/><rect x='15.5' y='7' width='1.5' height='10' rx='.75'/><rect x='19.75' y='10' width='1.5' height='4' rx='.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.07' y='9.85' width='1.61' height='4.29' rx='0.81'/><rect x='6.63' y='6.1' width='1.61' height='11.81' rx='0.81'/><rect x='11.19' y='2.34' width='1.61' height='19.32' rx='0.81'/><rect x='15.76' y='6.63' width='1.61' height='10.73' rx='0.81'/><rect x='20.32' y='9.85' width='1.61' height='4.29' rx='0.81'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 10.39v3.22M7.44 6.63v10.73M12 2.88v18.25M16.56 7.17v9.66M21.12 10.39v3.22'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='10' width='1.5' height='4' rx='.75'/><rect x='7.0' y='6.5' width='1.5' height='11' rx='.75'/><rect x='11.25' y='3' width='1.5' height='18' rx='.75'/><rect x='15.5' y='7' width='1.5' height='10' rx='.75'/><rect x='19.75' y='10' width='1.5' height='4' rx='.75'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='10' width='1.5' height='4' rx='.75'/><rect x='7.0' y='6.5' width='1.5' height='11' rx='.75'/><rect x='11.25' y='3' width='1.5' height='18' rx='.75'/><rect x='15.5' y='7' width='1.5' height='10' rx='.75'/><rect x='19.75' y='10' width='1.5' height='4' rx='.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
