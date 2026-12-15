<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 4.22h11.27M8.51 4.22v15.57'/><path d='M14.68 11.19h6.44M17.9 11.19v8.59'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4.75h10.5M8.75 4.75v14.5' fill='none' stroke-width='3'/><path d='M14.5 11.25h6M17.5 11.25v8' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 4.22h11.27M8.51 4.22v15.57' fill='none' stroke-width='3'/><path d='M14.68 11.19h6.44M17.9 11.19v8.59' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 4.22h11.27M8.51 4.22v15.57'/><path d='M14.68 11.19h6.44M17.9 11.19v8.59'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4.75h10.5M8.75 4.75v14.5' fill='none' stroke-width='3'/><path d='M14.5 11.25h6M17.5 11.25v8' fill='none' stroke-width='3'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M3.5 3.2H14Q14.3 3.2 14.6 3.4Q14.8 3.5 15.1 3.7Q15.3 3.9 15.4 4.2Q15.5 4.5 15.5 4.7Q15.5 5 15.4 5.3Q15.3 5.6 15.1 5.8Q14.8 6 14.6 6.1Q14.3 6.2 14 6.2H10.2V19.2Q10.2 19.5 10.1 19.8Q10 20.1 9.8 20.3Q9.6 20.5 9.3 20.6Q9 20.8 8.7 20.8Q8.5 20.8 8.2 20.6Q7.9 20.5 7.7 20.3Q7.5 20.1 7.4 19.8Q7.2 19.5 7.2 19.2V6.2H3.5Q3.2 6.2 2.9 6.1Q2.7 6 2.4 5.8Q2.2 5.6 2.1 5.3Q2 5 2 4.7Q2 4.5 2.1 4.2Q2.2 3.9 2.4 3.7Q2.7 3.5 2.9 3.4Q3.2 3.2 3.5 3.2Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
