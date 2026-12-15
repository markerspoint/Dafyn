<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.98' y='4.64' width='13.85' height='7.63' rx='2.87' transform='rotate(15 9.91 8.46)'/><rect x='19.21' y='12.75' width='1.91' height='7.63' rx='0.96'/><path d='M13.48 13.94v3.34h5.73'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.6' y='5.14' width='12.9' height='7.11' rx='2.67' transform='rotate(15 10.05 8.7)'/><rect x='18.72' y='12.7' width='1.78' height='7.11' rx='0.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.38 13.81v3.11h5.34' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.98' y='4.64' width='13.85' height='7.63' rx='2.87' transform='rotate(15 9.91 8.46)'/><rect x='19.21' y='12.75' width='1.91' height='7.63' rx='0.96'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.98' y='4.64' width='13.85' height='7.63' rx='2.87' transform='rotate(15 9.91 8.46)'/><rect x='19.21' y='12.75' width='1.91' height='7.63' rx='0.96'/><path d='M13.48 13.94v3.34h5.73'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.6' y='5.14' width='12.9' height='7.11' rx='2.67' transform='rotate(15 10.05 8.7)'/><rect x='18.72' y='12.7' width='1.78' height='7.11' rx='0.89'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.38 13.81v3.11h5.34' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
