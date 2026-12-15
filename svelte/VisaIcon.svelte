<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.79 20.26H6.42a2.91 2.91 0 0 1 -2.91 -2.91v-10.69a2.91 2.91 0 0 1 2.91 -2.91h6.8a2.91 2.91 0 0 1 2.91 2.91v3.89'/><circle cx='16.13' cy='15.89' r='4.37'/><path d='M14.43 16.13l1.21 1.21 2.19 -2.43'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M6.9 8.11h5.83M6.9 11.51h3.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='3.74' width='12.63' height='16.51' rx='2.91'/><circle cx='16.13' cy='15.89' r='4.37'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.9 8.11h5.83M6.9 11.51h3.4'/><circle cx='16.13' cy='15.89' r='6.07' stroke-width='1.5'/><path d='M14.43 16.13l1.21 1.21 2.19 -2.43' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.74' width='12.63' height='16.51' rx='2.91'/><circle cx='16.13' cy='15.89' r='4.37'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.74' width='12.63' height='16.51' rx='2.91'/><circle cx='16.13' cy='15.89' r='4.37'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.79 20.26H6.42a2.91 2.91 0 0 1 -2.91 -2.91v-10.69a2.91 2.91 0 0 1 2.91 -2.91h6.8a2.91 2.91 0 0 1 2.91 2.91v3.89'/><circle cx='16.13' cy='15.89' r='4.37'/><path d='M6.9 8.11h5.83M6.9 11.51h3.4'/><path d='M14.43 16.13l1.21 1.21 2.19 -2.43'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
