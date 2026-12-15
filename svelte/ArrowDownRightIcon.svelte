<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.35 2.24Q12 1.53 12.65 2.24L18.05 8.07Q18.71 8.78 17.74 8.78L6.26 8.78Q5.29 8.78 5.95 8.07Z' transform='rotate(135 12 12)'/><path d='M12 8.78V22.47' transform='rotate(135 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 2.91Q12 2.25 12.61 2.91L17.64 8.34Q18.25 9 17.35 9L6.65 9Q5.75 9 6.36 8.34Z' transform='rotate(135 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9V21.75' transform='rotate(135 12 12)' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.35 2.24Q12 1.53 12.65 2.24L18.05 8.07Q18.71 8.78 17.74 8.78L6.26 8.78Q5.29 8.78 5.95 8.07Z' transform='rotate(135 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.35 2.24Q12 1.53 12.65 2.24L18.05 8.07Q18.71 8.78 17.74 8.78L6.26 8.78Q5.29 8.78 5.95 8.07Z' transform='rotate(135 12 12)'/><path d='M12 8.78V22.47' transform='rotate(135 12 12)'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 2.91Q12 2.25 12.61 2.91L17.64 8.34Q18.25 9 17.35 9L6.65 9Q5.75 9 6.36 8.34Z' transform='rotate(135 12 12)'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9V21.75' transform='rotate(135 12 12)' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
