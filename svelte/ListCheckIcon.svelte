<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.14 5.16l1.88 1.88 3.22 -3.49'/><path d='M3.14 11.87 5.02 13.75l3.22 -3.49'/><path d='M3.14 18.58l1.88 1.88 3.22 -3.49'/><path d='M11.73 5.43H20.86M11.73 12.14H20.86M11.73 18.85H20.86'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 5.63l1.75 1.75 3 -3.25' fill='none' stroke-width='3'/><path d='M3.75 11.88 5.5 13.63l3 -3.25' fill='none' stroke-width='3'/><path d='M3.75 18.13l1.75 1.75 3 -3.25' fill='none' stroke-width='3'/><path d='M11.75 5.88H20.25M11.75 12.13H20.25M11.75 18.38H20.25' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.14 5.16l1.88 1.88 3.22 -3.49' fill='none' stroke-width='3'/><path d='M3.14 11.87 5.02 13.75l3.22 -3.49' fill='none' stroke-width='3'/><path d='M3.14 18.58l1.88 1.88 3.22 -3.49' fill='none' stroke-width='3'/><path d='M11.73 5.43H20.86M11.73 12.14H20.86M11.73 18.85H20.86' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.14 5.16l1.88 1.88 3.22 -3.49'/><path d='M3.14 11.87 5.02 13.75l3.22 -3.49'/><path d='M3.14 18.58l1.88 1.88 3.22 -3.49'/><path d='M11.73 5.43H20.86M11.73 12.14H20.86M11.73 18.85H20.86'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 5.63l1.75 1.75 3 -3.25' fill='none' stroke-width='3'/><path d='M3.75 11.88 5.5 13.63l3 -3.25' fill='none' stroke-width='3'/><path d='M3.75 18.13l1.75 1.75 3 -3.25' fill='none' stroke-width='3'/><path d='M11.75 5.88H20.25M11.75 12.13H20.25M11.75 18.38H20.25' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
