<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='9.66' cy='17.72' rx='3.49' ry='2.68' transform='rotate(-20 9.66 17.72)'/><path d='M12.88 3.5C13.42 6.45 18.25 6.99 17.71 11.82C17.17 9.67 15.03 9.13 12.88 8.87z'/><path d='M12.88 16.92V3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='9.82' cy='17.33' rx='3.25' ry='2.5' transform='rotate(-20 9.82 17.33)'/><path d='M12.82 4.08C13.32 6.83 17.82 7.33 17.32 11.83C16.82 9.83 14.82 9.33 12.82 9.08z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.82 16.58V4.08' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='9.66' cy='17.72' rx='3.49' ry='2.68' transform='rotate(-20 9.66 17.72)'/><path d='M12.88 3.5C13.42 6.45 18.25 6.99 17.71 11.82C17.17 9.67 15.03 9.13 12.88 8.87z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='9.66' cy='17.72' rx='3.49' ry='2.68' transform='rotate(-20 9.66 17.72)'/><path d='M12.88 3.5C13.42 6.45 18.25 6.99 17.71 11.82C17.17 9.67 15.03 9.13 12.88 8.87z'/><path d='M12.88 16.92V3.5'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='9.82' cy='17.33' rx='3.25' ry='2.5' transform='rotate(-20 9.82 17.33)'/><path d='M12.82 4.08C13.32 6.83 17.82 7.33 17.32 11.83C16.82 9.83 14.82 9.33 12.82 9.08z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.82 16.58V4.08' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
