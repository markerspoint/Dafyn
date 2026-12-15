<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.46 17.74V6.49a2.99 2.99 0 0 1 2.99 -2.99h9.19a0.92 0.92 0 0 1 0.92 0.92v15.16a0.92 0.92 0 0 1 -0.92 0.92H8.21a2.76 2.76 0 0 1 -2.76 -2.76z'/><path d='M18.32 16.82H8.21a1.84 1.84 0 0 0 -1.84 1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.59 7.86h5.05'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.46 17.74V6.49a2.99 2.99 0 0 1 2.99 -2.99h9.19a0.92 0.92 0 0 1 0.92 0.92v15.16a0.92 0.92 0 0 1 -0.92 0.92H8.21a2.76 2.76 0 0 1 -2.76 -2.76z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.78 16.82H8.21a1.84 1.84 0 0 0 -1.84 1.84' stroke-width='1.75'/><path d='M9.59 7.86h5.05'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.46 17.74V6.49a2.99 2.99 0 0 1 2.99 -2.99h9.19a0.92 0.92 0 0 1 0.92 0.92v15.16a0.92 0.92 0 0 1 -0.92 0.92H8.21a2.76 2.76 0 0 1 -2.76 -2.76z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.46 17.74V6.49a2.99 2.99 0 0 1 2.99 -2.99h9.19a0.92 0.92 0 0 1 0.92 0.92v15.16a0.92 0.92 0 0 1 -0.92 0.92H8.21a2.76 2.76 0 0 1 -2.76 -2.76z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.46 17.74V6.49a2.99 2.99 0 0 1 2.99 -2.99h9.19a0.92 0.92 0 0 1 0.92 0.92v15.16a0.92 0.92 0 0 1 -0.92 0.92H8.21a2.76 2.76 0 0 1 -2.76 -2.76z'/><path d='M18.32 16.82H8.21a1.84 1.84 0 0 0 -1.84 1.84'/><path d='M9.59 7.86h5.05'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
