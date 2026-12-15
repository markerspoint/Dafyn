<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.72 19.8a5.28 5.28 0 0 1 10.56 0z'/><path d='M5.57 15.49l-1.25 -0.72M18.43 15.49l1.25 -0.72M2.88 19.8h18.25'/><path d='M12 4.2v5.28M9.6 6.6 12 4.2l2.4 2.4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 19.27a4.92 4.92 0 0 1 9.84 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.01 15.25l-1.16 -0.67M17.99 15.25l1.16 -0.67M3.5 19.27h17'/><path d='M12 4.73v4.92M9.76 6.97 12 4.73l2.24 2.24'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.72 19.8a5.28 5.28 0 0 1 10.56 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.72 19.8a5.28 5.28 0 0 1 10.56 0z'/><path d='M5.57 15.49l-1.25 -0.72M18.43 15.49l1.25 -0.72M2.88 19.8h18.25'/><path d='M12 4.2v5.28M9.6 6.6 12 4.2l2.4 2.4'/></g>", "color": "<g fill=\"#fdba74\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 19.27a4.92 4.92 0 0 1 9.84 0z'/></g><g fill=\"none\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.01 15.25l-1.16 -0.67M17.99 15.25l1.16 -0.67M3.5 19.27h17'/><path d='M12 4.73v4.92M9.76 6.97 12 4.73l2.24 2.24'/></g><g fill=\"#f97316\" stroke=\"none\"><path d='M9.1 6.3 11.3 4 11.3 4Q11.4 3.9 11.6 3.8Q11.8 3.7 12 3.7Q12.2 3.7 12.4 3.8Q12.5 3.9 12.7 4Q12.7 4 12.7 4L12.7 4L14.9 6.3Q15.1 6.4 15.2 6.6Q15.2 6.8 15.2 7Q15.2 7.2 15.2 7.4Q15.1 7.5 14.9 7.7Q14.8 7.8 14.6 7.9Q14.4 8 14.2 8Q14 8 13.9 7.9Q13.7 7.8 13.5 7.7L13 7.1V9.7Q13 9.8 12.9 10Q12.8 10.2 12.7 10.4Q12.6 10.5 12.4 10.6Q12.2 10.7 12 10.7Q11.8 10.7 11.6 10.6Q11.4 10.5 11.3 10.4Q11.2 10.2 11.1 10Q11 9.8 11 9.7V7.1L10.5 7.7Q10.3 7.8 10.1 7.9Q10 8 9.8 8Q9.6 8 9.4 7.9Q9.2 7.8 9.1 7.7Q8.9 7.5 8.8 7.4Q8.8 7.2 8.8 7Q8.8 6.8 8.8 6.6Q8.9 6.4 9.1 6.3Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
