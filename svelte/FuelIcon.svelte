<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.91 8.46a1.77 1.77 0 0 1 0.53 -1.24L8.92 4.78A1.77 1.77 0 0 1 10.16 4.25h6.82A2.21 2.21 0 0 1 19.2 6.47v11.07a2.21 2.21 0 0 1 -2.21 2.21h-8.86A2.21 2.21 0 0 1 5.91 17.54z'/><path d='M12.11 7.35h3.99'/><path d='M12.55 10.67c1.46 1.73 2.3 2.92 2.3 4.07a2.3 2.3 0 0 1 -4.61 0c0 -1.15 0.84 -2.35 2.3 -4.07z'/><path d='M4.8 5.8 6.35 4.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.11 7.35h3.99'/><path d='M12.55 10.67c1.46 1.73 2.3 2.92 2.3 4.07a2.3 2.3 0 0 1 -4.61 0c0 -1.15 0.84 -2.35 2.3 -4.07z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.91 8.46a1.77 1.77 0 0 1 0.53 -1.24L8.92 4.78A1.77 1.77 0 0 1 10.16 4.25h6.82A2.21 2.21 0 0 1 19.2 6.47v11.07a2.21 2.21 0 0 1 -2.21 2.21h-8.86A2.21 2.21 0 0 1 5.91 17.54z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.8 5.8 6.35 4.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.91 8.46a1.77 1.77 0 0 1 0.53 -1.24L8.92 4.78A1.77 1.77 0 0 1 10.16 4.25h6.82A2.21 2.21 0 0 1 19.2 6.47v11.07a2.21 2.21 0 0 1 -2.21 2.21h-8.86A2.21 2.21 0 0 1 5.91 17.54z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.91 8.46a1.77 1.77 0 0 1 0.53 -1.24L8.92 4.78A1.77 1.77 0 0 1 10.16 4.25h6.82A2.21 2.21 0 0 1 19.2 6.47v11.07a2.21 2.21 0 0 1 -2.21 2.21h-8.86A2.21 2.21 0 0 1 5.91 17.54z'/><path d='M12.11 7.35h3.99'/><path d='M12.55 10.67c1.46 1.73 2.3 2.92 2.3 4.07a2.3 2.3 0 0 1 -4.61 0c0 -1.15 0.84 -2.35 2.3 -4.07z'/><path d='M4.8 5.8 6.35 4.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
