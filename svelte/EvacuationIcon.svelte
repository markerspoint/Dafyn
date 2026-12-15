<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.28' cy='5.07' r='2.19'/><path d='M13.82 9.2 11.15 14.31'/><path d='M13.58 9.69 10.18 9.93 7.5 12.61M13.82 9.69l2.19 2.92h2.92M11.15 14.31l3.9 2.44-0.73 4.38M11.15 14.31 9.45 17.96H5.07'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.06' cy='5.54' r='2.04'/><rect x='11.32' y='7.95' width='2.27' height='7.64' rx='1.13' transform='rotate(27.65 12.45 11.78)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.47 9.85 10.3 10.07 7.81 12.57M13.7 9.85l2.04 2.72h2.72M11.21 14.15l3.63 2.27-0.68 4.08M11.21 14.15 9.62 17.55H5.54' stroke-width='2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='15.28' cy='5.07' r='2.19'/><rect x='11.27' y='7.65' width='2.44' height='8.2' rx='1.21' transform='rotate(27.65 12.48 11.76)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.28' cy='5.07' r='2.19'/><path d='M13.82 9.2 11.15 14.31'/><path d='M13.58 9.69 10.18 9.93 7.5 12.61M13.82 9.69l2.19 2.92h2.92M11.15 14.31l3.9 2.44-0.73 4.38M11.15 14.31 9.45 17.96H5.07'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.06' cy='5.54' r='2.04'/><rect x='11.32' y='7.95' width='2.27' height='7.64' rx='1.13' transform='rotate(27.65 12.45 11.78)'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.47 9.85 10.3 10.07 7.81 12.57M13.7 9.85l2.04 2.72h2.72M11.21 14.15l3.63 2.27-0.68 4.08M11.21 14.15 9.62 17.55H5.54' stroke-width='2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
