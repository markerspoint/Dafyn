<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
