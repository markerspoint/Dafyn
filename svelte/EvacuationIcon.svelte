<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.06' cy='5.54' r='2.04'/><path d='M13.7 9.39 11.21 14.15'/><path d='M13.47 9.85 10.3 10.07 7.81 12.57M13.7 9.85l2.04 2.72h2.72M11.21 14.15l3.63 2.27-0.68 4.08M11.21 14.15 9.62 17.55H5.54'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.06' cy='5.54' r='2.04'/><rect x='11.32' y='7.95' width='2.27' height='7.64' rx='1.13' transform='rotate(27.65 12.45 11.78)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.47 9.85 10.3 10.07 7.81 12.57M13.7 9.85l2.04 2.72h2.72M11.21 14.15l3.63 2.27-0.68 4.08M11.21 14.15 9.62 17.55H5.54' stroke-width='2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='15.06' cy='5.54' r='2.04'/><rect x='11.32' y='7.95' width='2.27' height='7.64' rx='1.13' transform='rotate(27.65 12.45 11.78)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.06' cy='5.54' r='2.04'/><path d='M13.7 9.39 11.21 14.15'/><path d='M13.47 9.85 10.3 10.07 7.81 12.57M13.7 9.85l2.04 2.72h2.72M11.21 14.15l3.63 2.27-0.68 4.08M11.21 14.15 9.62 17.55H5.54'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.06' cy='5.54' r='2.04'/><rect x='11.32' y='7.95' width='2.27' height='7.64' rx='1.13' transform='rotate(27.65 12.45 11.78)'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.47 9.85 10.3 10.07 7.81 12.57M13.7 9.85l2.04 2.72h2.72M11.21 14.15l3.63 2.27-0.68 4.08M11.21 14.15 9.62 17.55H5.54' stroke-width='2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
