<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.35 3.58Q12 2.88 12.65 3.58L18.59 9.95Q19.25 10.66 18.28 10.66L5.72 10.66Q4.75 10.66 5.41 9.95Z'/><path d='M12 10.66V21.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 4.16Q12 3.5 12.61 4.16L18.14 10.09Q18.75 10.75 17.85 10.75L6.15 10.75Q5.25 10.75 5.86 10.09Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.75V20.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.35 3.58Q12 2.88 12.65 3.58L18.59 9.95Q19.25 10.66 18.28 10.66L5.72 10.66Q4.75 10.66 5.41 9.95Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.35 3.58Q12 2.88 12.65 3.58L18.59 9.95Q19.25 10.66 18.28 10.66L5.72 10.66Q4.75 10.66 5.41 9.95Z'/><path d='M12 10.66V21.12'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 4.16Q12 3.5 12.61 4.16L18.14 10.09Q18.75 10.75 17.85 10.75L6.15 10.75Q5.25 10.75 5.86 10.09Z'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.75V20.5' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 4.16Q12 3.5 12.61 4.16L18.14 10.09Q18.75 10.75 17.85 10.75L6.15 10.75Q5.25 10.75 5.86 10.09Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.75V20.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
