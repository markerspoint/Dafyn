<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.37 3.41v17.18M13.88 17.1 17.37 20.59l3.49 -3.49'/><path d='M3.14 6.1h9.12M3.14 12h6.98M3.14 17.9h4.83'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 16.75 17 20l3.25-3.25z'/><path d='M17 4v14.5'/><path d='M3.75 6.5h8.5M3.75 12h6.5M3.75 17.5h4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.88 17.1 17.37 20.59l3.49 -3.49z'/><path d='M17.37 3.41v15.57'/><path d='M3.14 6.1h9.12M3.14 12h6.98M3.14 17.9h4.83'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.37 3.41v17.18M13.88 17.1 17.37 20.59l3.49 -3.49'/><path d='M3.14 6.1h9.12M3.14 12h6.98M3.14 17.9h4.83'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 16.75 17 20l3.25-3.25z'/><path d='M17 4v14.5'/><path d='M3.75 6.5h8.5M3.75 12h6.5M3.75 17.5h4.5'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M3.8 5.5H12.2Q12.4 5.5 12.6 5.6Q12.8 5.7 13 5.8Q13.1 5.9 13.2 6.1Q13.2 6.3 13.2 6.5Q13.2 6.7 13.2 6.9Q13.1 7.1 13 7.2Q12.8 7.3 12.6 7.4Q12.4 7.5 12.2 7.5H3.8Q3.6 7.5 3.4 7.4Q3.2 7.3 3 7.2Q2.9 7.1 2.8 6.9Q2.8 6.7 2.8 6.5Q2.8 6.3 2.8 6.1Q2.9 5.9 3 5.8Q3.2 5.7 3.4 5.6Q3.6 5.5 3.8 5.5Z'/></g>", "tonal": "<g opacity=\".35\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 16.75 17 20l3.25-3.25z'/><path d='M17 4v14.5'/><path d='M3.75 6.5h8.5M3.75 12h6.5M3.75 17.5h4.5'/></g></g><g fill=\"currentColor\" stroke=\"none\"><path d='M3.8 5.5H12.2Q12.4 5.5 12.6 5.6Q12.8 5.7 13 5.8Q13.1 5.9 13.2 6.1Q13.2 6.3 13.2 6.5Q13.2 6.7 13.2 6.9Q13.1 7.1 13 7.2Q12.8 7.3 12.6 7.4Q12.4 7.5 12.2 7.5H3.8Q3.6 7.5 3.4 7.4Q3.2 7.3 3 7.2Q2.9 7.1 2.8 6.9Q2.8 6.7 2.8 6.5Q2.8 6.3 2.8 6.1Q2.9 5.9 3 5.8Q3.2 5.7 3.4 5.6Q3.6 5.5 3.8 5.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
