<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.46 8.82L5.78 8.82Q6.85 8.82 7.65 8.14L11.17 5.15Q12.13 4.34 12.13 5.6L12.13 18.4Q12.13 19.66 11.17 18.85L7.65 15.86Q6.85 15.18 5.78 15.18L4.46 15.18Q2.88 15.18 2.88 13.59L2.88 10.41Q2.88 8.82 4.46 8.82z'/><path d='M15.83 9.36l5.29 5.29M21.12 9.36l-5.29 5.29'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.98 9.04L6.21 9.04Q7.2 9.04 7.95 8.4L11.23 5.62Q12.12 4.86 12.12 6.04L12.12 17.96Q12.12 19.14 11.23 18.38L7.95 15.6Q7.2 14.96 6.21 14.96L4.98 14.96Q3.5 14.96 3.5 13.48L3.5 10.52Q3.5 9.04 4.98 9.04z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.57 9.54l4.93 4.93M20.5 9.54l-4.93 4.93' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.46 8.82L5.78 8.82Q6.85 8.82 7.65 8.14L11.17 5.15Q12.13 4.34 12.13 5.6L12.13 18.4Q12.13 19.66 11.17 18.85L7.65 15.86Q6.85 15.18 5.78 15.18L4.46 15.18Q2.88 15.18 2.88 13.59L2.88 10.41Q2.88 8.82 4.46 8.82z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.46 8.82L5.78 8.82Q6.85 8.82 7.65 8.14L11.17 5.15Q12.13 4.34 12.13 5.6L12.13 18.4Q12.13 19.66 11.17 18.85L7.65 15.86Q6.85 15.18 5.78 15.18L4.46 15.18Q2.88 15.18 2.88 13.59L2.88 10.41Q2.88 8.82 4.46 8.82z'/><path d='M15.83 9.36l5.29 5.29M21.12 9.36l-5.29 5.29'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.98 9.04L6.21 9.04Q7.2 9.04 7.95 8.4L11.23 5.62Q12.12 4.86 12.12 6.04L12.12 17.96Q12.12 19.14 11.23 18.38L7.95 15.6Q7.2 14.96 6.21 14.96L4.98 14.96Q3.5 14.96 3.5 13.48L3.5 10.52Q3.5 9.04 4.98 9.04z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.57 9.54l4.93 4.93M20.5 9.54l-4.93 4.93' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
