<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 3.14v7.25a5.37 5.37 0 0 0 10.73 0V3.14'/><path d='M4.49 20.86h15.03'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.75v6.75a5 5 0 0 0 10 0V3.75' fill='none' stroke-width='3'/><path d='M5 20.25h14' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.63 3.14v7.25a5.37 5.37 0 0 0 10.73 0V3.14' fill='none' stroke-width='3'/><path d='M4.49 20.86h15.03' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 3.14v7.25a5.37 5.37 0 0 0 10.73 0V3.14'/><path d='M4.49 20.86h15.03'/></g>", "color": "<g fill=\"#86efac\" stroke=\"#86efac\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.75v6.75a5 5 0 0 0 10 0V3.75' fill='none' stroke-width='3'/><path d='M5 20.25h14' fill='none' stroke-width='3'/></g><g fill=\"#22c55e\" stroke=\"none\"><path d='M8.5 3.8V10.5Q8.5 11.2 8.8 11.9Q9 12.5 9.5 13Q10 13.5 10.6 13.7Q11.3 14 12 14Q12.7 14 13.4 13.7Q14 13.5 14.5 13Q15 12.5 15.2 11.9Q15.5 11.2 15.5 10.5V3.8Q15.5 3.5 15.6 3.2Q15.7 2.9 15.9 2.7Q16.2 2.5 16.4 2.4Q16.7 2.2 17 2.2Q17.3 2.2 17.6 2.4Q17.8 2.5 18.1 2.7Q18.3 2.9 18.4 3.2Q18.5 3.5 18.5 3.8V10.5Q18.5 11.8 18 13Q17.5 14.2 16.6 15.1Q15.7 16 14.5 16.5Q13.3 17 12 17Q10.7 17 9.5 16.5Q8.3 16 7.4 15.1Q6.5 14.2 6 13Q5.5 11.8 5.5 10.5V3.8Q5.5 3.5 5.6 3.2Q5.7 2.9 5.9 2.7Q6.2 2.5 6.4 2.4Q6.7 2.2 7 2.2Q7.3 2.2 7.6 2.4Q7.8 2.5 8.1 2.7Q8.3 2.9 8.4 3.2Q8.5 3.5 8.5 3.8Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
