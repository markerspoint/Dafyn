<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 4.66h17.18M3.41 10.02h10.73'/><path d='M3.41 17.54c1.34 -2.42 2.95 -2.42 4.29 0s2.95 2.42 4.29 0 2.95 -2.42 4.29 0 2.95 2.42 4.29 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5.16h16M4 10.16h10' fill='none' stroke-width='3'/><path d='M4 17.16c1.25 -2.25 2.75 -2.25 4 0s2.75 2.25 4 0 2.75 -2.25 4 0 2.75 2.25 4 0' fill='none' stroke-width='2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.41 4.66h17.18M3.41 10.02h10.73' fill='none' stroke-width='3'/><path d='M3.41 17.54c1.34 -2.42 2.95 -2.42 4.29 0s2.95 2.42 4.29 0 2.95 -2.42 4.29 0 2.95 2.42 4.29 0' fill='none' stroke-width='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 4.66h17.18M3.41 10.02h10.73'/><path d='M3.41 17.54c1.34 -2.42 2.95 -2.42 4.29 0s2.95 2.42 4.29 0 2.95 -2.42 4.29 0 2.95 2.42 4.29 0'/></g>", "color": "<g fill=\"#86efac\" stroke=\"#86efac\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5.16h16M4 10.16h10' fill='none' stroke-width='3'/><path d='M4 17.16c1.25 -2.25 2.75 -2.25 4 0s2.75 2.25 4 0 2.75 -2.25 4 0 2.75 2.25 4 0' fill='none' stroke-width='2.5'/></g><g fill=\"#22c55e\" stroke=\"none\"><path d='M4 3.7H20Q20.3 3.7 20.6 3.8Q20.8 3.9 21.1 4.1Q21.3 4.3 21.4 4.6Q21.5 4.9 21.5 5.2Q21.5 5.5 21.4 5.7Q21.3 6 21.1 6.2Q20.8 6.4 20.6 6.5Q20.3 6.7 20 6.7H4Q3.7 6.7 3.4 6.5Q3.2 6.4 2.9 6.2Q2.7 6 2.6 5.7Q2.5 5.5 2.5 5.2Q2.5 4.9 2.6 4.6Q2.7 4.3 2.9 4.1Q3.2 3.9 3.4 3.8Q3.7 3.7 4 3.7ZM4 8.7H14Q14.3 8.7 14.6 8.8Q14.8 8.9 15.1 9.1Q15.3 9.3 15.4 9.6Q15.5 9.9 15.5 10.2Q15.5 10.5 15.4 10.7Q15.3 11 15.1 11.2Q14.8 11.4 14.6 11.5Q14.3 11.7 14 11.7H4Q3.7 11.7 3.4 11.5Q3.2 11.4 2.9 11.2Q2.7 11 2.6 10.7Q2.5 10.5 2.5 10.2Q2.5 9.9 2.6 9.6Q2.7 9.3 2.9 9.1Q3.2 8.9 3.4 8.8Q3.7 8.7 4 8.7Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
