<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.76 0 4.36 3.22 5.28 5.97 0.55 1.61 2.3 3.22 2.3 5.74 0 2.76 -2.53 5.28 -7.58 5.28S4.42 17.97 4.42 15.22c0 -2.53 1.75 -4.14 2.3 -5.74C7.64 6.72 9.24 3.5 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12' cy='14.53' r='2.76'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5c2.76 0 4.36 3.22 5.28 5.97 0.55 1.61 2.3 3.22 2.3 5.74 0 2.76 -2.53 5.28 -7.58 5.28S4.42 17.97 4.42 15.22c0 -2.53 1.75 -4.14 2.3 -5.74C7.64 6.72 9.24 3.5 12 3.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='14.53' r='2.76' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.76 0 4.36 3.22 5.28 5.97 0.55 1.61 2.3 3.22 2.3 5.74 0 2.76 -2.53 5.28 -7.58 5.28S4.42 17.97 4.42 15.22c0 -2.53 1.75 -4.14 2.3 -5.74C7.64 6.72 9.24 3.5 12 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c2.76 0 4.36 3.22 5.28 5.97 0.55 1.61 2.3 3.22 2.3 5.74 0 2.76 -2.53 5.28 -7.58 5.28S4.42 17.97 4.42 15.22c0 -2.53 1.75 -4.14 2.3 -5.74C7.64 6.72 9.24 3.5 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.76 0 4.36 3.22 5.28 5.97 0.55 1.61 2.3 3.22 2.3 5.74 0 2.76 -2.53 5.28 -7.58 5.28S4.42 17.97 4.42 15.22c0 -2.53 1.75 -4.14 2.3 -5.74C7.64 6.72 9.24 3.5 12 3.5z'/><circle cx='12' cy='14.53' r='2.76'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
