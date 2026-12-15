<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 2.88 14.58 14.58M18.01 18.01l2.84 2.84M21.12 2.88 9.42 14.58M5.99 18.01l-2.84 2.84'/><ellipse cx='16.29' cy='16.29' rx='3.76' ry='2.42' transform='rotate(-45 16.29 16.29)'/><ellipse cx='7.71' cy='16.29' rx='3.76' ry='2.42' transform='rotate(45 7.71 16.29)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='16' cy='16' rx='3.5' ry='2.25' transform='rotate(-45 16 16)'/><ellipse cx='8' cy='16' rx='3.5' ry='2.25' transform='rotate(45 8 16)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5 14.4 14.4M17.6 17.6l2.65 2.65M20.5 3.5 9.6 14.4M6.4 17.6l-2.65 2.65' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='16.29' cy='16.29' rx='3.76' ry='2.42' transform='rotate(-45 16.29 16.29)'/><ellipse cx='7.71' cy='16.29' rx='3.76' ry='2.42' transform='rotate(45 7.71 16.29)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 2.88 14.58 14.58M18.01 18.01l2.84 2.84M21.12 2.88 9.42 14.58M5.99 18.01l-2.84 2.84'/><ellipse cx='16.29' cy='16.29' rx='3.76' ry='2.42' transform='rotate(-45 16.29 16.29)'/><ellipse cx='7.71' cy='16.29' rx='3.76' ry='2.42' transform='rotate(45 7.71 16.29)'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='16' cy='16' rx='3.5' ry='2.25' transform='rotate(-45 16 16)'/><ellipse cx='8' cy='16' rx='3.5' ry='2.25' transform='rotate(45 8 16)'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5 14.4 14.4M17.6 17.6l2.65 2.65M20.5 3.5 9.6 14.4M6.4 17.6l-2.65 2.65' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
