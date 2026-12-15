<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.14' y='3.41' width='17.71' height='3.22' rx='1.61'/><rect x='6.36' y='10.39' width='11.27' height='3.22' rx='1.61'/><rect x='9.58' y='17.37' width='4.83' height='3.22' rx='1.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4' width='16.5' height='3' rx='1.5'/><rect x='6.75' y='10.5' width='10.5' height='3' rx='1.5'/><rect x='9.75' y='17' width='4.5' height='3' rx='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.14' y='3.41' width='17.71' height='3.22' rx='1.61'/><rect x='6.36' y='10.39' width='11.27' height='3.22' rx='1.61'/><rect x='9.58' y='17.37' width='4.83' height='3.22' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.14' y='3.41' width='17.71' height='3.22' rx='1.61'/><rect x='6.36' y='10.39' width='11.27' height='3.22' rx='1.61'/><rect x='9.58' y='17.37' width='4.83' height='3.22' rx='1.61'/></g>", "color": "<g fill=\"#f9a8d4\" stroke=\"#f9a8d4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4' width='16.5' height='3' rx='1.5'/><rect x='6.75' y='10.5' width='10.5' height='3' rx='1.5'/><rect x='9.75' y='17' width='4.5' height='3' rx='1.5'/></g><g fill=\"#ec4899\" stroke=\"none\"><path d='M5.2 3H18.8Q19.3 3 19.7 3.2Q20.2 3.4 20.5 3.7Q20.9 4.1 21.1 4.5Q21.2 5 21.2 5.5Q21.2 6 21.1 6.5Q20.9 6.9 20.5 7.3Q20.2 7.6 19.7 7.8Q19.3 8 18.8 8H5.2Q4.7 8 4.3 7.8Q3.8 7.6 3.5 7.3Q3.1 6.9 2.9 6.5Q2.8 6 2.8 5.5Q2.8 5 2.9 4.5Q3.1 4.1 3.5 3.7Q3.8 3.4 4.3 3.2Q4.7 3 5.2 3ZM8.2 9.5H15.8Q16.3 9.5 16.7 9.7Q17.2 9.9 17.5 10.2Q17.9 10.6 18.1 11Q18.2 11.5 18.2 12Q18.2 12.5 18.1 13Q17.9 13.4 17.5 13.8Q17.2 14.1 16.7 14.3Q16.3 14.5 15.8 14.5H8.2Q7.7 14.5 7.3 14.3Q6.8 14.1 6.5 13.8Q6.1 13.4 5.9 13Q5.8 12.5 5.8 12Q5.8 11.5 5.9 11Q6.1 10.6 6.5 10.2Q6.8 9.9 7.3 9.7Q7.7 9.5 8.2 9.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
