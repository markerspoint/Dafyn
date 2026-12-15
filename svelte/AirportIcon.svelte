<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 3.5h13.41a0.97 0.97 0 0 1 0.93 1.24l-1.36 4.47a1.46 1.46 0 0 1 -1.4 1.04H7.14a1.46 1.46 0 0 1 -1.4 -1.04L4.36 4.74A0.97 0.97 0 0 1 5.3 3.5z'/><path d='M9.33 10.25 8.11 20.5M14.67 10.25 15.89 20.5'/><path d='M4.71 20.5h14.57'/><path d='M7.87 6.9h8.26'/><path d='M11.03 20.5v-3.4a0.97 0.97 0 0 1 1.94 0v3.4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.87 6.9h8.26' stroke-width='1.8'/><path d='M11.03 20.5v-3.4a0.97 0.97 0 0 1 1.94 0v3.4z' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 3.5h13.41a0.97 0.97 0 0 1 0.93 1.24l-1.36 4.47a1.46 1.46 0 0 1 -1.4 1.04H7.14a1.46 1.46 0 0 1 -1.4 -1.04L4.36 4.74A0.97 0.97 0 0 1 5.3 3.5z'/><path d='M9.33 10.25h5.34l1.21 10.25H8.11z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.71 20.5h14.57'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.3 3.5h13.41a0.97 0.97 0 0 1 0.93 1.24l-1.36 4.47a1.46 1.46 0 0 1 -1.4 1.04H7.14a1.46 1.46 0 0 1 -1.4 -1.04L4.36 4.74A0.97 0.97 0 0 1 5.3 3.5z'/><path d='M9.33 10.25h5.34l1.21 10.25H8.11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 3.5h13.41a0.97 0.97 0 0 1 0.93 1.24l-1.36 4.47a1.46 1.46 0 0 1 -1.4 1.04H7.14a1.46 1.46 0 0 1 -1.4 -1.04L4.36 4.74A0.97 0.97 0 0 1 5.3 3.5z'/><path d='M9.33 10.25 8.11 20.5M14.67 10.25 15.89 20.5'/><path d='M4.71 20.5h14.57'/><path d='M7.87 6.9h8.26'/><path d='M11.03 20.5v-3.4a0.97 0.97 0 0 1 1.94 0v3.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
