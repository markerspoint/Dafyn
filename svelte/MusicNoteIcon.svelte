<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.78' cy='17.37' r='3.76'/><path d='M12.54 17.37V3.41'/><path d='M12.54 2.88l4.72 1.82a2.68 2.68 0 0 1 1.72 2.47v2.42L12.54 7.17z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='17' r='3.5'/><path d='M12.5 3.5l4.4 1.7a2.5 2.5 0 0 1 1.6 2.3v2.25L12.5 7.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.5 17V7' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8.78' cy='17.37' r='3.76'/><path d='M12.54 2.88l4.72 1.82a2.68 2.68 0 0 1 1.72 2.47v2.42L12.54 7.17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.78' cy='17.37' r='3.76'/><path d='M12.54 17.37V3.41'/><path d='M12.54 2.88l4.72 1.82a2.68 2.68 0 0 1 1.72 2.47v2.42L12.54 7.17z'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='17' r='3.5'/><path d='M12.5 3.5l4.4 1.7a2.5 2.5 0 0 1 1.6 2.3v2.25L12.5 7.5z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.5 17V7' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
