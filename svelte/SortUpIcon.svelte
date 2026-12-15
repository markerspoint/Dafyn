<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.37 20.59V3.41M13.88 6.9 17.37 3.41l3.49 3.49'/><path d='M3.14 6.1h4.83M3.14 12h6.98M3.14 17.9h9.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 7.25 17 4l3.25 3.25z'/><path d='M17 20V5.5'/><path d='M3.75 6.5h4.5M3.75 12h6.5M3.75 17.5h8.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.88 6.9 17.37 3.41l3.49 3.49z'/><path d='M17.37 20.59V5.02'/><path d='M3.14 6.1h4.83M3.14 12h6.98M3.14 17.9h9.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.37 20.59V3.41M13.88 6.9 17.37 3.41l3.49 3.49'/><path d='M3.14 6.1h4.83M3.14 12h6.98M3.14 17.9h9.12'/></g>", "color": "<g fill=\"#fdba74\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 7.25 17 4l3.25 3.25z'/><path d='M17 20V5.5'/><path d='M3.75 6.5h4.5M3.75 12h6.5M3.75 17.5h8.5'/></g><g fill=\"#f97316\" stroke=\"none\"><path d='M13 6.5 16.3 3.3Q16.4 3.2 16.6 3.1Q16.8 3 17 3Q17.2 3 17.4 3.1Q17.6 3.2 17.7 3.3L21 6.5Q21.1 6.7 21.2 6.9Q21.2 7.1 21.2 7.2Q21.2 7.4 21.2 7.6Q21.1 7.8 21 8Q20.7 8.2 20.2 8.2H18V20Q18 20.2 17.9 20.4Q17.8 20.6 17.7 20.7Q17.6 20.8 17.4 20.9Q17.2 21 17 21Q16.8 21 16.6 20.9Q16.4 20.8 16.3 20.7Q16.2 20.6 16.1 20.4Q16 20.2 16 20V8.2H13.8Q13.6 8.2 13.4 8.2Q13.2 8.1 13 8Q12.9 7.8 12.8 7.6Q12.7 7.4 12.8 7.2Q12.8 6.8 13 6.5ZM3.8 11H10.2Q10.4 11 10.6 11.1Q10.8 11.2 11 11.3Q11.1 11.4 11.2 11.6Q11.2 11.8 11.2 12Q11.2 12.2 11.2 12.4Q11.1 12.6 11 12.7Q10.8 12.8 10.6 12.9Q10.4 13 10.2 13H3.8Q3.6 13 3.4 12.9Q3.2 12.8 3 12.7Q2.9 12.6 2.8 12.4Q2.8 12.2 2.8 12Q2.8 11.8 2.8 11.6Q2.9 11.4 3 11.3Q3.2 11.2 3.4 11.1Q3.6 11 3.8 11Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
