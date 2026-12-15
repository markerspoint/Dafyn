<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5 6.78 13.42a1.49 1.49 0 0 1 0 -1.72L9.44 7.46h5.12l2.65 4.24a1.49 1.49 0 0 1 0 1.72z'/><rect x='8.74' y='3.5' width='6.52' height='2.33' rx='1.16'/><path d='M12 19.8v-5.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12' cy='12.82' r='1.16'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 20.5 6.78 13.42a1.49 1.49 0 0 1 0 -1.72L9.44 7.46h5.12l2.65 4.24a1.49 1.49 0 0 1 0 1.72z'/><rect x='8.74' y='3.5' width='6.52' height='2.33' rx='1.16'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.27v-5.59' stroke-width='1.6'/><circle cx='12' cy='12.82' r='1.4' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5 6.78 13.42a1.49 1.49 0 0 1 0 -1.72L9.44 7.46h5.12l2.65 4.24a1.49 1.49 0 0 1 0 1.72z'/><rect x='8.74' y='3.5' width='6.52' height='2.33' rx='1.16'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 20.5 6.78 13.42a1.49 1.49 0 0 1 0 -1.72L9.44 7.46h5.12l2.65 4.24a1.49 1.49 0 0 1 0 1.72z'/><rect x='8.74' y='3.5' width='6.52' height='2.33' rx='1.16'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5 6.78 13.42a1.49 1.49 0 0 1 0 -1.72L9.44 7.46h5.12l2.65 4.24a1.49 1.49 0 0 1 0 1.72z'/><rect x='8.74' y='3.5' width='6.52' height='2.33' rx='1.16'/><path d='M12 19.8v-5.12'/><circle cx='12' cy='12.82' r='1.16'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
