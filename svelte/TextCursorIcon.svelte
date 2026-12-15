<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 3.14h1.34A2.68 2.68 0 0 1 12 5.83a2.68 2.68 0 0 1 2.68 -2.68h1.34M7.97 20.86h1.34A2.68 2.68 0 0 0 12 18.17a2.68 2.68 0 0 0 2.68 2.68h1.34M12 5.83v12.35M9.32 12h5.37'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 3.75h1.25A2.5 2.5 0 0 1 12 6.25a2.5 2.5 0 0 1 2.5-2.5h1.25M8.25 20.25h1.25A2.5 2.5 0 0 0 12 17.75a2.5 2.5 0 0 0 2.5 2.5h1.25M12 6.25v11.5M9.5 12h5' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.97 3.14h1.34A2.68 2.68 0 0 1 12 5.83a2.68 2.68 0 0 1 2.68 -2.68h1.34M7.97 20.86h1.34A2.68 2.68 0 0 0 12 18.17a2.68 2.68 0 0 0 2.68 2.68h1.34M12 5.83v12.35M9.32 12h5.37' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 3.14h1.34A2.68 2.68 0 0 1 12 5.83a2.68 2.68 0 0 1 2.68 -2.68h1.34M7.97 20.86h1.34A2.68 2.68 0 0 0 12 18.17a2.68 2.68 0 0 0 2.68 2.68h1.34M12 5.83v12.35M9.32 12h5.37'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 3.75h1.25A2.5 2.5 0 0 1 12 6.25a2.5 2.5 0 0 1 2.5-2.5h1.25M8.25 20.25h1.25A2.5 2.5 0 0 0 12 17.75a2.5 2.5 0 0 0 2.5 2.5h1.25M12 6.25v11.5M9.5 12h5' fill='none' stroke-width='3'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 3.75h1.25A2.5 2.5 0 0 1 12 6.25a2.5 2.5 0 0 1 2.5-2.5h1.25M8.25 20.25h1.25A2.5 2.5 0 0 0 12 17.75a2.5 2.5 0 0 0 2.5 2.5h1.25M12 6.25v11.5M9.5 12h5' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
