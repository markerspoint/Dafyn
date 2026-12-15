<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c4.37 0 7.53 3.01 7.53 7.04 0 4.76 -4.37 9.96 -7.53 9.96S4.47 15.3 4.47 10.54C4.47 6.51 7.63 3.5 12 3.5z'/><path d='M7.14 10.54c2.19 -0.24 3.64 0.97 3.89 2.91-2.19 0.24 -3.64 -0.97 -3.89 -2.91zM16.86 10.54c-2.19 -0.24 -3.64 0.97 -3.89 2.91 2.19 0.24 3.64 -0.97 3.89 -2.91z' fill='currentColor' stroke-width='1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.14 10.54c2.19 -0.24 3.64 0.97 3.89 2.91-2.19 0.24 -3.64 -0.97 -3.89 -2.91zM16.86 10.54c-2.19 -0.24 -3.64 0.97 -3.89 2.91 2.19 0.24 3.64 -0.97 3.89 -2.91z' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c4.37 0 7.53 3.01 7.53 7.04 0 4.76 -4.37 9.96 -7.53 9.96S4.47 15.3 4.47 10.54C4.47 6.51 7.63 3.5 12 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c4.37 0 7.53 3.01 7.53 7.04 0 4.76 -4.37 9.96 -7.53 9.96S4.47 15.3 4.47 10.54C4.47 6.51 7.63 3.5 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c4.37 0 7.53 3.01 7.53 7.04 0 4.76 -4.37 9.96 -7.53 9.96S4.47 15.3 4.47 10.54C4.47 6.51 7.63 3.5 12 3.5z'/><path d='M7.14 10.54c2.19 -0.24 3.64 0.97 3.89 2.91-2.19 0.24 -3.64 -0.97 -3.89 -2.91zM16.86 10.54c-2.19 -0.24 -3.64 0.97 -3.89 2.91 2.19 0.24 3.64 -0.97 3.89 -2.91z' fill='currentColor' stroke-width='1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
