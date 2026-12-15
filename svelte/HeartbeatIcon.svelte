<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19.65c-0.34 0 -0.68 -0.12 -0.97 -0.35C7.05 16.21 3.5 13 3.5 8.82A4.47 4.47 0 0 1 7.97 4.35c1.65 0 3.01 0.83 4.03 2.19C13.02 5.18 14.38 4.35 16.03 4.35a4.47 4.47 0 0 1 4.47 4.47c0 4.18 -3.55 7.38 -7.53 10.48-0.29 0.23 -0.63 0.35 -0.97 0.35z'/><path d='M6.9 11.64h2.19l1.46 -2.43 2.43 4.61 1.46 -2.19h2.67'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.9 11.64h2.19l1.46 -2.43 2.43 4.61 1.46 -2.19h2.67' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19.65c-0.34 0 -0.68 -0.12 -0.97 -0.35C7.05 16.21 3.5 13 3.5 8.82A4.47 4.47 0 0 1 7.97 4.35c1.65 0 3.01 0.83 4.03 2.19C13.02 5.18 14.38 4.35 16.03 4.35a4.47 4.47 0 0 1 4.47 4.47c0 4.18 -3.55 7.38 -7.53 10.48-0.29 0.23 -0.63 0.35 -0.97 0.35z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 19.65c-0.34 0 -0.68 -0.12 -0.97 -0.35C7.05 16.21 3.5 13 3.5 8.82A4.47 4.47 0 0 1 7.97 4.35c1.65 0 3.01 0.83 4.03 2.19C13.02 5.18 14.38 4.35 16.03 4.35a4.47 4.47 0 0 1 4.47 4.47c0 4.18 -3.55 7.38 -7.53 10.48-0.29 0.23 -0.63 0.35 -0.97 0.35z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19.65c-0.34 0 -0.68 -0.12 -0.97 -0.35C7.05 16.21 3.5 13 3.5 8.82A4.47 4.47 0 0 1 7.97 4.35c1.65 0 3.01 0.83 4.03 2.19C13.02 5.18 14.38 4.35 16.03 4.35a4.47 4.47 0 0 1 4.47 4.47c0 4.18 -3.55 7.38 -7.53 10.48-0.29 0.23 -0.63 0.35 -0.97 0.35z'/><path d='M6.9 11.64h2.19l1.46 -2.43 2.43 4.61 1.46 -2.19h2.67'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
