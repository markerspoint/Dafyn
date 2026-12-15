<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.83 6.36C16.13 4.49 14.25 3.14 12 3.14c-2.68 0 -4.83 1.61 -4.83 3.86 0 1.72 1.18 2.79 3.33 3.38'/><path d='M3.14 12h17.71'/><path d='M16.03 14.68c0.54 0.59 0.81 1.29 0.81 2.09 0 2.36 -2.15 4.08 -4.83 4.08-2.42 0 -4.29 -1.18 -4.99 -3.11'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 6.75C15.85 5 14.1 3.75 12 3.75c-2.5 0-4.5 1.5-4.5 3.6 0 1.6 1.1 2.6 3.1 3.15' fill='none' stroke-width='3'/><path d='M3.75 12h16.5' fill='none' stroke-width='3'/><path d='M15.75 14.5c.5.55.75 1.2.75 1.95 0 2.2-2 3.8-4.5 3.8-2.25 0-4-1.1-4.65-2.9' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M16.83 6.36C16.13 4.49 14.25 3.14 12 3.14c-2.68 0 -4.83 1.61 -4.83 3.86 0 1.72 1.18 2.79 3.33 3.38' fill='none' stroke-width='3'/><path d='M3.14 12h17.71' fill='none' stroke-width='3'/><path d='M16.03 14.68c0.54 0.59 0.81 1.29 0.81 2.09 0 2.36 -2.15 4.08 -4.83 4.08-2.42 0 -4.29 -1.18 -4.99 -3.11' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.83 6.36C16.13 4.49 14.25 3.14 12 3.14c-2.68 0 -4.83 1.61 -4.83 3.86 0 1.72 1.18 2.79 3.33 3.38'/><path d='M3.14 12h17.71'/><path d='M16.03 14.68c0.54 0.59 0.81 1.29 0.81 2.09 0 2.36 -2.15 4.08 -4.83 4.08-2.42 0 -4.29 -1.18 -4.99 -3.11'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 6.75C15.85 5 14.1 3.75 12 3.75c-2.5 0-4.5 1.5-4.5 3.6 0 1.6 1.1 2.6 3.1 3.15' fill='none' stroke-width='3'/><path d='M3.75 12h16.5' fill='none' stroke-width='3'/><path d='M15.75 14.5c.5.55.75 1.2.75 1.95 0 2.2-2 3.8-4.5 3.8-2.25 0-4-1.1-4.65-2.9' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
