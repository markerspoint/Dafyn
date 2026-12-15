<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.14' y='3.95' width='8.59' height='3.22' rx='1.61'/><rect x='7.97' y='10.39' width='8.59' height='3.22' rx='1.61'/><rect x='12.27' y='16.83' width='8.59' height='3.22' rx='1.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4.5' width='8' height='3' rx='1.5'/><rect x='8.25' y='10.5' width='8' height='3' rx='1.5'/><rect x='12.25' y='16.5' width='8' height='3' rx='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.14' y='3.95' width='8.59' height='3.22' rx='1.61'/><rect x='7.97' y='10.39' width='8.59' height='3.22' rx='1.61'/><rect x='12.27' y='16.83' width='8.59' height='3.22' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.14' y='3.95' width='8.59' height='3.22' rx='1.61'/><rect x='7.97' y='10.39' width='8.59' height='3.22' rx='1.61'/><rect x='12.27' y='16.83' width='8.59' height='3.22' rx='1.61'/></g>", "color": "<g fill=\"#fdba74\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4.5' width='8' height='3' rx='1.5'/><rect x='8.25' y='10.5' width='8' height='3' rx='1.5'/><rect x='12.25' y='16.5' width='8' height='3' rx='1.5'/></g><g fill=\"#f97316\" stroke=\"none\"><path d='M9.8 9.5H14.8Q15.3 9.5 15.7 9.7Q16.2 9.9 16.5 10.2Q16.9 10.6 17.1 11Q17.2 11.5 17.2 12Q17.2 12.5 17.1 13Q16.9 13.4 16.5 13.8Q16.2 14.1 15.7 14.3Q15.3 14.5 14.8 14.5H9.8Q9.2 14.5 8.8 14.3Q8.3 14.1 8 13.8Q7.6 13.4 7.4 13Q7.2 12.5 7.2 12Q7.2 11.5 7.4 11Q7.6 10.6 8 10.2Q8.3 9.9 8.8 9.7Q9.2 9.5 9.8 9.5ZM5.2 3.5H10.2Q10.8 3.5 11.2 3.7Q11.7 3.9 12 4.2Q12.4 4.6 12.6 5Q12.8 5.5 12.8 6Q12.8 6.5 12.6 7Q12.4 7.4 12 7.8Q11.7 8.1 11.2 8.3Q10.8 8.5 10.2 8.5H5.2Q4.7 8.5 4.3 8.3Q3.8 8.1 3.5 7.8Q3.1 7.4 2.9 7Q2.8 6.5 2.8 6Q2.8 5.5 2.9 5Q3.1 4.6 3.5 4.2Q3.8 3.9 4.3 3.7Q4.7 3.5 5.2 3.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
