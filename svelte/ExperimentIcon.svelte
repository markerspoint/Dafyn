<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.97 8.62h6.05M10.14 8.62v2.79L5.57 18.36a1.4 1.4 0 0 0 1.16 2.14h10.53a1.4 1.4 0 0 0 1.16 -2.14L13.86 11.42v-2.79'/><path d='M7.81 15.37h8.38'/><circle cx='10.6' cy='5.13' r='1.16' fill='currentColor'/><circle cx='14.33' cy='4.2' r='0.7' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.74 15.37h6.52' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.14 8.62v2.79L5.57 18.36a1.4 1.4 0 0 0 1.16 2.14h10.53a1.4 1.4 0 0 0 1.16 -2.14L13.86 11.42v-2.79z'/><circle cx='10.6' cy='5.13' r='1.16' fill='currentColor'/><circle cx='14.33' cy='4.2' r='0.7' fill='currentColor'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.97 8.62h6.05'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.14 8.62v2.79L5.57 18.36a1.4 1.4 0 0 0 1.16 2.14h10.53a1.4 1.4 0 0 0 1.16 -2.14L13.86 11.42v-2.79z'/><circle cx='10.6' cy='5.13' r='1.16' fill='currentColor'/><circle cx='14.33' cy='4.2' r='0.7' fill='currentColor'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.97 8.62h6.05M10.14 8.62v2.79L5.57 18.36a1.4 1.4 0 0 0 1.16 2.14h10.53a1.4 1.4 0 0 0 1.16 -2.14L13.86 11.42v-2.79'/><path d='M7.81 15.37h8.38'/><circle cx='10.6' cy='5.13' r='1.16' fill='currentColor'/><circle cx='14.33' cy='4.2' r='0.7' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
