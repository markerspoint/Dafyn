<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.4 11.3V9.12A2.42 2.42 0 0 1 8.51 5.25a4.36 4.36 0 0 1 6.97 0 2.42 2.42 0 0 1 1.11 3.87V11.3z'/><path d='M7.4 9.36h9.2'/><path d='M9.78 12.51a2.42 2.42 0 1 0 4.44 0'/><path d='M5.7 20.5v-0.24a2.91 2.91 0 0 1 2.91 -2.91h6.78a2.91 2.91 0 0 1 2.91 2.91v0.24'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.4 9.36h9.2' stroke-width='1.4'/><path d='M7.16 12.37h9.69' stroke-width='1.3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.4 11.3V9.12A2.42 2.42 0 0 1 8.51 5.25a4.36 4.36 0 0 1 6.97 0 2.42 2.42 0 0 1 1.11 3.87V11.3z'/><circle cx='12' cy='13.48' r='2.42'/><path d='M5.7 20.5v-0.24a2.91 2.91 0 0 1 2.91 -2.91h6.78a2.91 2.91 0 0 1 2.91 2.91v0.24z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.4 11.3V9.12A2.42 2.42 0 0 1 8.51 5.25a4.36 4.36 0 0 1 6.97 0 2.42 2.42 0 0 1 1.11 3.87V11.3z'/><circle cx='12' cy='13.48' r='2.42'/><path d='M5.7 20.5v-0.24a2.91 2.91 0 0 1 2.91 -2.91h6.78a2.91 2.91 0 0 1 2.91 2.91v0.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.4 11.3V9.12A2.42 2.42 0 0 1 8.51 5.25a4.36 4.36 0 0 1 6.97 0 2.42 2.42 0 0 1 1.11 3.87V11.3z'/><path d='M7.4 9.36h9.2'/><path d='M9.78 12.51a2.42 2.42 0 1 0 4.44 0'/><path d='M5.7 20.5v-0.24a2.91 2.91 0 0 1 2.91 -2.91h6.78a2.91 2.91 0 0 1 2.91 2.91v0.24'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
