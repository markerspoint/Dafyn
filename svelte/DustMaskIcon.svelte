<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 7.75C7.75 6.64 9.76 6.19 12 6.19s4.25 0.45 6.26 1.57V11.11c0 3.94 -2.77 6.71 -6.26 6.71s-6.26 -2.77 -6.26 -6.71z'/><path d='M5.74 8.87H4.62a1.12 1.12 0 0 0 -1.12 1.12v1.34c0 0.81 0.54 1.43 1.34 1.66L6.18 13.35M18.26 8.87h1.12a1.12 1.12 0 0 1 1.12 1.12v1.34c0 0.81 -0.54 1.43 -1.34 1.66l-1.34 0.36'/><path d='M8.87 10.22h6.26M9.32 13.35h5.37'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.87 10.22h6.26M9.32 13.35h5.37' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 7.75C7.75 6.64 9.76 6.19 12 6.19s4.25 0.45 6.26 1.57V11.11c0 3.94 -2.77 6.71 -6.26 6.71s-6.26 -2.77 -6.26 -6.71z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 8.87H4.62a1.12 1.12 0 0 0 -1.12 1.12v1.34c0 0.81 0.54 1.43 1.34 1.66L6.18 13.35M18.26 8.87h1.12a1.12 1.12 0 0 1 1.12 1.12v1.34c0 0.81 -0.54 1.43 -1.34 1.66l-1.34 0.36'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.74 7.75C7.75 6.64 9.76 6.19 12 6.19s4.25 0.45 6.26 1.57V11.11c0 3.94 -2.77 6.71 -6.26 6.71s-6.26 -2.77 -6.26 -6.71z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 7.75C7.75 6.64 9.76 6.19 12 6.19s4.25 0.45 6.26 1.57V11.11c0 3.94 -2.77 6.71 -6.26 6.71s-6.26 -2.77 -6.26 -6.71z'/><path d='M5.74 8.87H4.62a1.12 1.12 0 0 0 -1.12 1.12v1.34c0 0.81 0.54 1.43 1.34 1.66L6.18 13.35M18.26 8.87h1.12a1.12 1.12 0 0 1 1.12 1.12v1.34c0 0.81 -0.54 1.43 -1.34 1.66l-1.34 0.36'/><path d='M8.87 10.22h6.26M9.32 13.35h5.37'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
