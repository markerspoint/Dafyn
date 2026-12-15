<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 13.42 12 3.5 16.25 13.42M9.26 10.11h5.48'/><path d='M4.44 18.14h15.11M7.04 15.78 4.44 18.14l2.6 2.36M16.96 15.78 19.56 18.14l-2.6 2.36'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 13.42 12 3.5 16.25 13.42M9.26 10.11h5.48' fill='none' stroke-width='3'/><path d='M7.28 15.78 4.21 18.14 7.28 20.5z'/><path d='M16.72 15.78l3.07 2.36L16.72 20.5z'/><path d='M6.33 18.14h11.33' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.75 13.42 12 3.5 16.25 13.42M9.26 10.11h5.48' fill='none' stroke-width='3'/><path d='M7.28 15.78 4.21 18.14 7.28 20.5z'/><path d='M16.72 15.78l3.07 2.36L16.72 20.5z'/><path d='M6.33 18.14h11.33' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 13.42 12 3.5 16.25 13.42M9.26 10.11h5.48'/><path d='M4.44 18.14h15.11M7.04 15.78 4.44 18.14l2.6 2.36M16.96 15.78 19.56 18.14l-2.6 2.36'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 13.42 12 3.5 16.25 13.42M9.26 10.11h5.48' fill='none' stroke-width='3'/><path d='M7.28 15.78 4.21 18.14 7.28 20.5z'/><path d='M16.72 15.78l3.07 2.36L16.72 20.5z'/><path d='M6.33 18.14h11.33' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
