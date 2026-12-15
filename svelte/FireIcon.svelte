<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.22 2.76 5.05 5.05 5.05 7.81a5.05 5.05 0 0 1 -10.11 0c0 -1.61 0.69 -2.99 1.84 -4.14 0.23 1.38 0.92 2.3 1.84 2.76 0 -2.3 0.46 -4.36 1.38 -6.43z'/><path d='M12 16.36a1.84 1.84 0 0 1 -1.84 -1.84c0 -1.15 0.92 -2.3 1.84 -3.22 0.92 0.92 1.84 2.07 1.84 3.22a1.84 1.84 0 0 1 -1.84 1.84z'/><path d='M5.11 17.74l13.78 2.76M18.89 17.74l-13.78 2.76'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.36a1.84 1.84 0 0 1 -1.84 -1.84c0 -1.15 0.92 -2.3 1.84 -3.22 0.92 0.92 1.84 2.07 1.84 3.22a1.84 1.84 0 0 1 -1.84 1.84z' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.22 2.76 5.05 5.05 5.05 7.81a5.05 5.05 0 0 1 -10.11 0c0 -1.61 0.69 -2.99 1.84 -4.14 0.23 1.38 0.92 2.3 1.84 2.76 0 -2.3 0.46 -4.36 1.38 -6.43z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 17.74l13.78 2.76M18.89 17.74l-13.78 2.76'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c3.22 2.76 5.05 5.05 5.05 7.81a5.05 5.05 0 0 1 -10.11 0c0 -1.61 0.69 -2.99 1.84 -4.14 0.23 1.38 0.92 2.3 1.84 2.76 0 -2.3 0.46 -4.36 1.38 -6.43z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.22 2.76 5.05 5.05 5.05 7.81a5.05 5.05 0 0 1 -10.11 0c0 -1.61 0.69 -2.99 1.84 -4.14 0.23 1.38 0.92 2.3 1.84 2.76 0 -2.3 0.46 -4.36 1.38 -6.43z'/><path d='M12 16.36a1.84 1.84 0 0 1 -1.84 -1.84c0 -1.15 0.92 -2.3 1.84 -3.22 0.92 0.92 1.84 2.07 1.84 3.22a1.84 1.84 0 0 1 -1.84 1.84z'/><path d='M5.11 17.74l13.78 2.76M18.89 17.74l-13.78 2.76'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
