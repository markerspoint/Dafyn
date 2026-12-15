<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.1' y='8.51' width='11.81' height='6.98' rx='2.41'/><path d='M2.88 2.88h18.25M2.88 21.12h18.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.18' y='8.56' width='11.65' height='6.89' rx='2.38'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 3h18M3 21h18' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.1' y='8.51' width='11.81' height='6.98' rx='2.41'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.1' y='8.51' width='11.81' height='6.98' rx='2.41'/><path d='M2.88 2.88h18.25M2.88 21.12h18.25'/></g>", "color": "<g fill=\"#fdba74\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.18' y='8.56' width='11.65' height='6.89' rx='2.38'/></g><g fill=\"none\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 3h18M3 21h18' stroke-width='1.5'/></g><g fill=\"#f97316\" stroke=\"none\"><path d='M8.6 7.6H15.5Q16.1 7.6 16.8 7.8Q17.4 8.1 17.8 8.5Q18.3 9 18.6 9.6Q18.8 10.3 18.8 10.9V13.1Q18.8 13.8 18.6 14.4Q18.3 15 17.8 15.5Q17.4 15.9 16.8 16.2Q16.1 16.4 15.5 16.4H8.6Q7.9 16.4 7.2 16.2Q6.6 15.9 6.2 15.5Q5.7 15 5.4 14.4Q5.2 13.8 5.2 13.1V10.9Q5.2 10.3 5.4 9.6Q5.7 9 6.2 8.5Q6.6 8.1 7.2 7.8Q7.9 7.6 8.6 7.6ZM3 2.2H21Q21.1 2.2 21.3 2.3Q21.4 2.4 21.5 2.5Q21.6 2.6 21.7 2.7Q21.8 2.9 21.8 3Q21.8 3.1 21.7 3.3Q21.6 3.4 21.5 3.5Q21.4 3.6 21.3 3.7Q21.1 3.8 21 3.8H3Q2.9 3.8 2.7 3.7Q2.6 3.6 2.5 3.5Q2.4 3.4 2.3 3.3Q2.2 3.1 2.2 3Q2.2 2.9 2.3 2.7Q2.4 2.6 2.5 2.5Q2.6 2.4 2.7 2.3Q2.9 2.2 3 2.2Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
