<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.02 9.43h13.68v5.99a5.7 5.7 0 0 1 -5.7 5.7h-2.28a5.7 5.7 0 0 1 -5.7 -5.7z'/><path d='M16.7 11.14h1.14a3.13 3.13 0 0 1 0 6.28h-1.71'/><path d='M7.58 2.88c-0.86 0.86 -0.86 2 0 2.85M12.14 2.88c-0.86 0.86 -0.86 2 0 2.85'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.14 9.47h13.49v5.91a5.62 5.62 0 0 1 -5.62 5.62h-2.25a5.62 5.62 0 0 1 -5.62 -5.62z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.63 11.15h1.13a3.09 3.09 0 0 1 0 6.19h-1.68' stroke-width='1.5'/><path d='M7.65 3c-0.85 0.85 -0.85 1.97 0 2.81M12.14 3c-0.85 0.85 -0.85 1.97 0 2.81' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.02 9.43h13.68v5.99a5.7 5.7 0 0 1 -5.7 5.7h-2.28a5.7 5.7 0 0 1 -5.7 -5.7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.02 9.43h13.68v5.99a5.7 5.7 0 0 1 -5.7 5.7h-2.28a5.7 5.7 0 0 1 -5.7 -5.7z'/><path d='M16.7 11.14h1.14a3.13 3.13 0 0 1 0 6.28h-1.71'/><path d='M7.58 2.88c-0.86 0.86 -0.86 2 0 2.85M12.14 2.88c-0.86 0.86 -0.86 2 0 2.85'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.14 9.47h13.49v5.91a5.62 5.62 0 0 1 -5.62 5.62h-2.25a5.62 5.62 0 0 1 -5.62 -5.62z'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.63 11.15h1.13a3.09 3.09 0 0 1 0 6.19h-1.68' stroke-width='1.5'/><path d='M7.65 3c-0.85 0.85 -0.85 1.97 0 2.81M12.14 3c-0.85 0.85 -0.85 1.97 0 2.81' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
