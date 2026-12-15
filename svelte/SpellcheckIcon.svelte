<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 14.11 7.64 3.27 12.4 14.11M4.57 10.41h6.14'/><path d='M11.6 17.55l3.18 3.18 6.34 -6.88'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.97 7.94 3.87 12.37 13.97M5.08 10.52h5.72' fill='none' stroke-width='3'/><path d='M11.63 17.17l2.96 2.96 5.91 -6.41' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 14.11 7.64 3.27 12.4 14.11M4.57 10.41h6.14' fill='none' stroke-width='3'/><path d='M11.6 17.55l3.18 3.18 6.34 -6.88' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 14.11 7.64 3.27 12.4 14.11M4.57 10.41h6.14'/><path d='M11.6 17.55l3.18 3.18 6.34 -6.88'/></g>", "color": "<g fill=\"#86efac\" stroke=\"#86efac\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.97 7.94 3.87 12.37 13.97M5.08 10.52h5.72' fill='none' stroke-width='3'/><path d='M11.63 17.17l2.96 2.96 5.91 -6.41' fill='none' stroke-width='3'/></g><g fill=\"#22c55e\" stroke=\"none\"><path d='M2.1 13.4 6.6 3.3Q6.7 3 6.9 2.8Q7.1 2.6 7.4 2.5Q7.7 2.4 8 2.4Q8.3 2.4 8.5 2.5Q9.1 2.7 9.3 3.3L13.7 13.4Q13.9 13.6 13.9 13.9Q13.9 14.2 13.8 14.5Q13.7 14.8 13.5 15Q13.2 15.2 13 15.3Q12.7 15.5 12.4 15.5Q12.1 15.5 11.8 15.4Q11.5 15.3 11.3 15.1Q11.1 14.8 11 14.6L9.9 12H6L4.9 14.6Q4.8 14.8 4.5 15.1Q4.3 15.3 4 15.4Q3.8 15.5 3.5 15.5Q3.2 15.5 2.9 15.3Q2.6 15.2 2.4 15Q2.2 14.8 2.1 14.5Q2 14.2 2 13.9Q2 13.6 2.1 13.4ZM8.6 9 7.9 7.6 7.3 9Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
