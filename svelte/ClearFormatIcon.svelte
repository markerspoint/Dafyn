<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.14 3.95h12.35M9.32 3.95v16.1'/><path d='M15.49 14.68l5.37 5.37M20.86 14.68l-5.37 5.37'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 4.5h11.5M9.5 4.5v15' fill='none' stroke-width='3'/><path d='M15.25 14.5l5 5M20.25 14.5l-5 5' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.14 3.95h12.35M9.32 3.95v16.1' fill='none' stroke-width='3'/><path d='M15.49 14.68l5.37 5.37M20.86 14.68l-5.37 5.37' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.14 3.95h12.35M9.32 3.95v16.1'/><path d='M15.49 14.68l5.37 5.37M20.86 14.68l-5.37 5.37'/></g>", "color": "<g fill=\"#c4b5fd\" stroke=\"#c4b5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 4.5h11.5M9.5 4.5v15' fill='none' stroke-width='3'/><path d='M15.25 14.5l5 5M20.25 14.5l-5 5' fill='none' stroke-width='3'/></g><g fill=\"#8b5cf6\" stroke=\"none\"><path d='M3.8 3H15.2Q15.5 3 15.8 3.1Q16.1 3.2 16.3 3.4Q16.5 3.7 16.6 3.9Q16.7 4.2 16.8 4.5Q16.7 4.8 16.6 5.1Q16.5 5.3 16.3 5.6Q16.1 5.8 15.8 5.9Q15.5 6 15.2 6H11V19.5Q11 19.8 10.9 20.1Q10.8 20.3 10.6 20.6Q10.3 20.8 10.1 20.9Q9.8 21 9.5 21Q9.2 21 8.9 20.9Q8.7 20.8 8.4 20.6Q8.2 20.3 8.1 20.1Q8 19.8 8 19.5V6H3.8Q3.5 6 3.2 5.9Q2.9 5.8 2.7 5.6Q2.5 5.3 2.4 5.1Q2.2 4.8 2.2 4.5Q2.2 4.2 2.4 3.9Q2.5 3.7 2.7 3.4Q2.9 3.2 3.2 3.1Q3.5 3 3.8 3Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
