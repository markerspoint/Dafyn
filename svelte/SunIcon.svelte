<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4.75'/><path d='M19.75 12L21.5 12M17.48 17.48L18.72 18.72M12 19.75L12 21.5M6.52 17.48L5.28 18.72M4.25 12L2.5 12M6.52 6.52L5.28 5.28M12 4.25L12 2.5M17.48 6.52L18.72 5.28'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.75 12L21.5 12M17.48 17.48L18.72 18.72M12 19.75L12 21.5M6.52 17.48L5.28 18.72M4.25 12L2.5 12M6.52 6.52L5.28 5.28M12 4.25L12 2.5M17.48 6.52L18.72 5.28'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='4.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4.75'/><path d='M19.75 12L21.5 12M17.48 17.48L18.72 18.72M12 19.75L12 21.5M6.52 17.48L5.28 18.72M4.25 12L2.5 12M6.52 6.52L5.28 5.28M12 4.25L12 2.5M17.48 6.52L18.72 5.28'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
