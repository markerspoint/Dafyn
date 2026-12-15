<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.14 3.95h12.35M9.32 3.95v16.1'/><path d='M15.49 14.68l5.37 5.37M20.86 14.68l-5.37 5.37'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 4.5h11.5M9.5 4.5v15' fill='none' stroke-width='3'/><path d='M15.25 14.5l5 5M20.25 14.5l-5 5' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.14 3.95h12.35M9.32 3.95v16.1' fill='none' stroke-width='3'/><path d='M15.49 14.68l5.37 5.37M20.86 14.68l-5.37 5.37' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.14 3.95h12.35M9.32 3.95v16.1'/><path d='M15.49 14.68l5.37 5.37M20.86 14.68l-5.37 5.37'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 4.5h11.5M9.5 4.5v15' fill='none' stroke-width='3'/><path d='M15.25 14.5l5 5M20.25 14.5l-5 5' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
