<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.27 2.93L15.09 9.02Q15.62 9.54 15.09 10.08L12.18 12.99L15.62 16.95Q16.14 17.74 15.09 17.47C12.71 16.95 11.12 18.01 12.71 20.65Q12.98 21.45 12.18 20.92C9.27 18.81 9.53 15.63 11.91 15.63L8.48 11.66Q7.94 11.13 8.48 10.6L11.12 7.7L8.74 3.72Q8.48 2.67 9.27 2.93z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.46 3.55L14.88 9.22Q15.37 9.71 14.88 10.21L12.17 12.92L15.37 16.61Q15.86 17.35 14.88 17.1C12.66 16.61 11.18 17.6 12.66 20.06Q12.91 20.8 12.17 20.31C9.46 18.34 9.7 15.38 11.92 15.38L8.72 11.68Q8.22 11.19 8.72 10.7L11.18 7.99L8.96 4.29Q8.72 3.31 9.46 3.55z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.27 2.93L15.09 9.02Q15.62 9.54 15.09 10.08L12.18 12.99L15.62 16.95Q16.14 17.74 15.09 17.47C12.71 16.95 11.12 18.01 12.71 20.65Q12.98 21.45 12.18 20.92C9.27 18.81 9.53 15.63 11.91 15.63L8.48 11.66Q7.94 11.13 8.48 10.6L11.12 7.7L8.74 3.72Q8.48 2.67 9.27 2.93z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.27 2.93L15.09 9.02Q15.62 9.54 15.09 10.08L12.18 12.99L15.62 16.95Q16.14 17.74 15.09 17.47C12.71 16.95 11.12 18.01 12.71 20.65Q12.98 21.45 12.18 20.92C9.27 18.81 9.53 15.63 11.91 15.63L8.48 11.66Q7.94 11.13 8.48 10.6L11.12 7.7L8.74 3.72Q8.48 2.67 9.27 2.93z'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.46 3.55L14.88 9.22Q15.37 9.71 14.88 10.21L12.17 12.92L15.37 16.61Q15.86 17.35 14.88 17.1C12.66 16.61 11.18 17.6 12.66 20.06Q12.91 20.8 12.17 20.31C9.46 18.34 9.7 15.38 11.92 15.38L8.72 11.68Q8.22 11.19 8.72 10.7L11.18 7.99L8.96 4.29Q8.72 3.31 9.46 3.55z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
