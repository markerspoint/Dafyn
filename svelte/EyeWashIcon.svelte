<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.1c2.07 -3.12 5.01 -4.82 8.5 -4.82s6.43 1.7 8.5 4.82c-2.07 3.12 -5.01 4.82 -8.5 4.82s-6.43 -1.7 -8.5 -4.82z'/><path d='M12 4.07c1.24 1.42 1.93 2.53 1.93 3.45a1.93 1.93 0 0 1 -3.86 0c0 -0.92 0.69 -2.02 1.93 -3.45z'/><circle cx='12' cy='15.1' r='2.3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='15.1' r='2.3' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.1c2.07 -3.12 5.01 -4.82 8.5 -4.82s6.43 1.7 8.5 4.82c-2.07 3.12 -5.01 4.82 -8.5 4.82s-6.43 -1.7 -8.5 -4.82z'/><path d='M12 4.07c1.24 1.42 1.93 2.53 1.93 3.45a1.93 1.93 0 0 1 -3.86 0c0 -0.92 0.69 -2.02 1.93 -3.45z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='15.1' r='0.69'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 15.1c2.07 -3.12 5.01 -4.82 8.5 -4.82s6.43 1.7 8.5 4.82c-2.07 3.12 -5.01 4.82 -8.5 4.82s-6.43 -1.7 -8.5 -4.82z'/><path d='M12 4.07c1.24 1.42 1.93 2.53 1.93 3.45a1.93 1.93 0 0 1 -3.86 0c0 -0.92 0.69 -2.02 1.93 -3.45z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.1c2.07 -3.12 5.01 -4.82 8.5 -4.82s6.43 1.7 8.5 4.82c-2.07 3.12 -5.01 4.82 -8.5 4.82s-6.43 -1.7 -8.5 -4.82z'/><path d='M12 4.07c1.24 1.42 1.93 2.53 1.93 3.45a1.93 1.93 0 0 1 -3.86 0c0 -0.92 0.69 -2.02 1.93 -3.45z'/><circle cx='12' cy='15.1' r='2.3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
