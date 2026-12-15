<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.39 4.71h-0.49A1.94 1.94 0 0 0 4.96 6.66v3.16L3.5 12l1.46 2.19v3.16a1.94 1.94 0 0 0 1.94 1.94h0.49M16.61 4.71h0.49a1.94 1.94 0 0 1 1.94 1.94v3.16L20.5 12l-1.46 2.19v3.16a1.94 1.94 0 0 1 -1.94 1.94h-0.49'/><path d='M9.81 9.33l4.37 5.34M14.19 9.33l-4.37 5.34'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.39 4.71h-0.49A1.94 1.94 0 0 0 4.96 6.66v3.16L3.5 12l1.46 2.19v3.16a1.94 1.94 0 0 0 1.94 1.94h0.49M16.61 4.71h0.49a1.94 1.94 0 0 1 1.94 1.94v3.16L20.5 12l-1.46 2.19v3.16a1.94 1.94 0 0 1 -1.94 1.94h-0.49' fill='none' stroke-width='3'/><path d='M9.81 9.33l4.37 5.34M14.19 9.33l-4.37 5.34' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.39 4.71h-0.49A1.94 1.94 0 0 0 4.96 6.66v3.16L3.5 12l1.46 2.19v3.16a1.94 1.94 0 0 0 1.94 1.94h0.49M16.61 4.71h0.49a1.94 1.94 0 0 1 1.94 1.94v3.16L20.5 12l-1.46 2.19v3.16a1.94 1.94 0 0 1 -1.94 1.94h-0.49' fill='none' stroke-width='3'/><path d='M9.81 9.33l4.37 5.34M14.19 9.33l-4.37 5.34' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.39 4.71h-0.49A1.94 1.94 0 0 0 4.96 6.66v3.16L3.5 12l1.46 2.19v3.16a1.94 1.94 0 0 0 1.94 1.94h0.49M16.61 4.71h0.49a1.94 1.94 0 0 1 1.94 1.94v3.16L20.5 12l-1.46 2.19v3.16a1.94 1.94 0 0 1 -1.94 1.94h-0.49'/><path d='M9.81 9.33l4.37 5.34M14.19 9.33l-4.37 5.34'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.39 4.71h-0.49A1.94 1.94 0 0 0 4.96 6.66v3.16L3.5 12l1.46 2.19v3.16a1.94 1.94 0 0 0 1.94 1.94h0.49M16.61 4.71h0.49a1.94 1.94 0 0 1 1.94 1.94v3.16L20.5 12l-1.46 2.19v3.16a1.94 1.94 0 0 1 -1.94 1.94h-0.49' fill='none' stroke-width='3'/><path d='M9.81 9.33l4.37 5.34M14.19 9.33l-4.37 5.34' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
