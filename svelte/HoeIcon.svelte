<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.62 15.37h6.49v4a1.75 1.75 0 0 1 -1.75 1.75H7.87a1.25 1.25 0 0 1 -0.94 -2.05z'/><rect x='14.36' y='2.88' width='3' height='4.74' rx='1.5'/><path d='M15.86 7.62v7.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 15.14h6.05v3.73a1.63 1.63 0 0 1 -1.63 1.63H8.15a1.16 1.16 0 0 1 -0.88 -1.91z'/><rect x='14.2' y='3.5' width='2.79' height='4.42' rx='1.4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.6 7.92v7.22' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.62 15.37h6.49v4a1.75 1.75 0 0 1 -1.75 1.75H7.87a1.25 1.25 0 0 1 -0.94 -2.05z'/><rect x='14.36' y='2.88' width='3' height='4.74' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.62 15.37h6.49v4a1.75 1.75 0 0 1 -1.75 1.75H7.87a1.25 1.25 0 0 1 -0.94 -2.05z'/><rect x='14.36' y='2.88' width='3' height='4.74' rx='1.5'/><path d='M15.86 7.62v7.75'/></g>", "color": "<g fill=\"#fdba74\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 15.14h6.05v3.73a1.63 1.63 0 0 1 -1.63 1.63H8.15a1.16 1.16 0 0 1 -0.88 -1.91z'/><rect x='14.2' y='3.5' width='2.79' height='4.42' rx='1.4'/></g><g fill=\"none\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.6 7.92v7.22' stroke-width='1.5'/></g><g fill=\"#f97316\" stroke=\"none\"><path d='M15.6 2.5Q16.1 2.5 16.5 2.7Q17 2.9 17.3 3.2Q17.6 3.5 17.8 4Q18 4.4 18 4.9V6.5Q18 7 17.8 7.5Q17.6 7.9 17.3 8.2Q17 8.5 16.5 8.7Q16.4 8.8 16.4 8.8Q16 8.9 15.6 8.9Q15.2 8.9 14.8 8.8Q14.8 8.8 14.7 8.7Q14.2 8.5 13.9 8.2Q13.6 7.9 13.4 7.5Q13.2 7 13.2 6.5V4.9Q13.2 4.4 13.4 4Q13.6 3.5 13.9 3.2Q14.2 2.9 14.7 2.7Q15.1 2.5 15.6 2.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
