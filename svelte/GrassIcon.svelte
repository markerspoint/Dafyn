<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.58 20.03C10.58 13.89 11.06 8.22 12.47 3.97 13.42 8.22 13.65 13.89 13.42 20.03z'/><path d='M6.33 20.03C6.33 16.25 5.62 13.18 3.74 10.58 6.81 12 8.46 15.31 8.93 20.03z'/><path d='M15.07 20.03C15.54 15.54 17.19 12.24 20.26 10.58 18.38 13.18 17.67 16.25 17.67 20.03z'/><path d='M3.5 20.03h17'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.58 20.03C10.58 13.89 11.06 8.22 12.47 3.97 13.42 8.22 13.65 13.89 13.42 20.03z'/><path d='M6.33 20.03C6.33 16.25 5.62 13.18 3.74 10.58 6.81 12 8.46 15.31 8.93 20.03z'/><path d='M15.07 20.03C15.54 15.54 17.19 12.24 20.26 10.58 18.38 13.18 17.67 16.25 17.67 20.03z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.03h17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.58 20.03C10.58 13.89 11.06 8.22 12.47 3.97 13.42 8.22 13.65 13.89 13.42 20.03z'/><path d='M6.33 20.03C6.33 16.25 5.62 13.18 3.74 10.58 6.81 12 8.46 15.31 8.93 20.03z'/><path d='M15.07 20.03C15.54 15.54 17.19 12.24 20.26 10.58 18.38 13.18 17.67 16.25 17.67 20.03z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.58 20.03C10.58 13.89 11.06 8.22 12.47 3.97 13.42 8.22 13.65 13.89 13.42 20.03z'/><path d='M6.33 20.03C6.33 16.25 5.62 13.18 3.74 10.58 6.81 12 8.46 15.31 8.93 20.03z'/><path d='M15.07 20.03C15.54 15.54 17.19 12.24 20.26 10.58 18.38 13.18 17.67 16.25 17.67 20.03z'/><path d='M3.5 20.03h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
