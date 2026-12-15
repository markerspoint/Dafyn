<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.42 9.66L20.08 7.59Q21.12 7 21.12 8.2L21.12 15.8Q21.12 17 20.08 16.41L16.42 14.34Q15.38 13.75 15.38 12.55L15.38 11.45Q15.38 10.25 16.42 9.66z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.18' width='11.64' height='11.64' rx='3.49'/><path d='M16.12 9.82L19.53 7.89Q20.5 7.34 20.5 8.46L20.5 15.54Q20.5 16.66 19.53 16.11L16.12 14.18Q15.15 13.63 15.15 12.51L15.15 11.49Q15.15 10.37 16.12 9.82z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.42 9.66L20.08 7.59Q21.12 7 21.12 8.2L21.12 15.8Q21.12 17 20.08 16.41L16.42 14.34Q15.38 13.75 15.38 12.55L15.38 11.45Q15.38 10.25 16.42 9.66z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.42 9.66L20.08 7.59Q21.12 7 21.12 8.2L21.12 15.8Q21.12 17 20.08 16.41L16.42 14.34Q15.38 13.75 15.38 12.55L15.38 11.45Q15.38 10.25 16.42 9.66z'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.18' width='11.64' height='11.64' rx='3.49'/><path d='M16.12 9.82L19.53 7.89Q20.5 7.34 20.5 8.46L20.5 15.54Q20.5 16.66 19.53 16.11L16.12 14.18Q15.15 13.63 15.15 12.51L15.15 11.49Q15.15 10.37 16.12 9.82z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.18' width='11.64' height='11.64' rx='3.49'/><path d='M16.12 9.82L19.53 7.89Q20.5 7.34 20.5 8.46L20.5 15.54Q20.5 16.66 19.53 16.11L16.12 14.18Q15.15 13.63 15.15 12.51L15.15 11.49Q15.15 10.37 16.12 9.82z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
