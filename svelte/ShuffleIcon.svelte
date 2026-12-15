<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.27 16.73Q21 17.25 20.27 17.77L16.48 20.48Q15.75 21 15.75 20.1L15.75 14.4Q15.75 13.5 16.48 14.02Z'/><path d='M3.25 6.75L5.5 6.75Q8.5 6.75 10.25 10.5L11.25 12.75Q13.25 17.25 15.75 17.25'/><path d='M20.27 7.27Q21 6.75 20.27 6.23L16.48 3.52Q15.75 3 15.75 3.9L15.75 9.6Q15.75 10.5 16.48 9.98Z'/><path d='M3.25 17.25L5.5 17.25Q8.5 17.25 10.25 13.5L11.25 11.25Q13.25 6.75 15.75 6.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.27 16.73Q21 17.25 20.27 17.77L16.48 20.48Q15.75 21 15.75 20.1L15.75 14.4Q15.75 13.5 16.48 14.02Z'/><path d='M20.27 7.27Q21 6.75 20.27 6.23L16.48 3.52Q15.75 3 15.75 3.9L15.75 9.6Q15.75 10.5 16.48 9.98Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 6.75L5.5 6.75Q8.5 6.75 10.25 10.5L11.25 12.75Q13.25 17.25 15.75 17.25'/><path d='M3.25 17.25L5.5 17.25Q8.5 17.25 10.25 13.5L11.25 11.25Q13.25 6.75 15.75 6.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.27 16.73Q21 17.25 20.27 17.77L16.48 20.48Q15.75 21 15.75 20.1L15.75 14.4Q15.75 13.5 16.48 14.02Z'/><path d='M20.27 7.27Q21 6.75 20.27 6.23L16.48 3.52Q15.75 3 15.75 3.9L15.75 9.6Q15.75 10.5 16.48 9.98Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.27 16.73Q21 17.25 20.27 17.77L16.48 20.48Q15.75 21 15.75 20.1L15.75 14.4Q15.75 13.5 16.48 14.02Z'/><path d='M3.25 6.75L5.5 6.75Q8.5 6.75 10.25 10.5L11.25 12.75Q13.25 17.25 15.75 17.25'/><path d='M20.27 7.27Q21 6.75 20.27 6.23L16.48 3.52Q15.75 3 15.75 3.9L15.75 9.6Q15.75 10.5 16.48 9.98Z'/><path d='M3.25 17.25L5.5 17.25Q8.5 17.25 10.25 13.5L11.25 11.25Q13.25 6.75 15.75 6.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
