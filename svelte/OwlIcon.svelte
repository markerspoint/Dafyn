<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.77 3.58c1.2 0.72 2.49 1.68 3.45 2.4h5.56c0.96 -0.72 2.25 -1.68 3.45 -2.4a0.58 0.58 0 0 1 0.86 0.48v9.35a7.1 7.1 0 0 1 -14.19 0V4.06a0.58 0.58 0 0 1 0.86 -0.48z'/><circle cx='9.12' cy='10.77' r='2.4'/><circle cx='14.88' cy='10.77' r='2.4'/><path d='M11.28 14.61 12 15.8 12.72 14.61z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.12' cy='10.77' r='2.4'/><circle cx='14.88' cy='10.77' r='2.4'/><path d='M11.28 14.61 12 15.8 12.72 14.61z'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.77 3.58c1.2 0.72 2.49 1.68 3.45 2.4h5.56c0.96 -0.72 2.25 -1.68 3.45 -2.4a0.58 0.58 0 0 1 0.86 0.48v9.35a7.1 7.1 0 0 1 -14.19 0V4.06a0.58 0.58 0 0 1 0.86 -0.48z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.77 3.58c1.2 0.72 2.49 1.68 3.45 2.4h5.56c0.96 -0.72 2.25 -1.68 3.45 -2.4a0.58 0.58 0 0 1 0.86 0.48v9.35a7.1 7.1 0 0 1 -14.19 0V4.06a0.58 0.58 0 0 1 0.86 -0.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.77 3.58c1.2 0.72 2.49 1.68 3.45 2.4h5.56c0.96 -0.72 2.25 -1.68 3.45 -2.4a0.58 0.58 0 0 1 0.86 0.48v9.35a7.1 7.1 0 0 1 -14.19 0V4.06a0.58 0.58 0 0 1 0.86 -0.48z'/><circle cx='9.12' cy='10.77' r='2.4'/><circle cx='14.88' cy='10.77' r='2.4'/><path d='M11.28 14.61 12 15.8 12.72 14.61z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
