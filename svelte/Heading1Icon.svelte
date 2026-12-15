<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.68 5.02v13.96M12.81 5.02v13.96M3.68 12h9.12'/><path d='M17.1 8.24 20.32 5.56v13.42'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 5.5v13M12.75 5.5v13M4.25 12h8.5' fill='none' stroke-width='3'/><path d='M16.75 8.5 19.75 6v12.5' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.68 5.02v13.96M12.81 5.02v13.96M3.68 12h9.12' fill='none' stroke-width='3'/><path d='M17.1 8.24 20.32 5.56v13.42' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.68 5.02v13.96M12.81 5.02v13.96M3.68 12h9.12'/><path d='M17.1 8.24 20.32 5.56v13.42'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 5.5v13M12.75 5.5v13M4.25 12h8.5' fill='none' stroke-width='3'/><path d='M16.75 8.5 19.75 6v12.5' fill='none' stroke-width='3'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 5.5v13M12.75 5.5v13M4.25 12h8.5' fill='none' stroke-width='3'/><path d='M16.75 8.5 19.75 6v12.5' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
