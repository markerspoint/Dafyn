<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 17.33L3.5 10.9Q3.5 9.52 4.69 8.81L10.81 5.18Q12 4.47 13.19 5.18L19.31 8.81Q20.5 9.52 20.5 10.9L20.5 17.33Q20.5 19.17 18.66 19.17L5.34 19.17Q3.5 19.17 3.5 17.33z'/><path d='M7.64 19.17v-7.35a0.92 0.92 0 0 1 0.92 -0.92h6.89a0.92 0.92 0 0 1 0.92 0.92v7.35'/><rect x='9.93' y='14.81' width='4.14' height='4.36' rx='0.92'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.64 19.17v-7.35a0.92 0.92 0 0 1 0.92 -0.92h6.89a0.92 0.92 0 0 1 0.92 0.92v7.35z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 17.33L3.5 10.9Q3.5 9.52 4.69 8.81L10.81 5.18Q12 4.47 13.19 5.18L19.31 8.81Q20.5 9.52 20.5 10.9L20.5 17.33Q20.5 19.17 18.66 19.17L5.34 19.17Q3.5 19.17 3.5 17.33z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.93' y='14.81' width='4.14' height='4.36' rx='0.92'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 17.33L3.5 10.9Q3.5 9.52 4.69 8.81L10.81 5.18Q12 4.47 13.19 5.18L19.31 8.81Q20.5 9.52 20.5 10.9L20.5 17.33Q20.5 19.17 18.66 19.17L5.34 19.17Q3.5 19.17 3.5 17.33z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 17.33L3.5 10.9Q3.5 9.52 4.69 8.81L10.81 5.18Q12 4.47 13.19 5.18L19.31 8.81Q20.5 9.52 20.5 10.9L20.5 17.33Q20.5 19.17 18.66 19.17L5.34 19.17Q3.5 19.17 3.5 17.33z'/><path d='M7.64 19.17v-7.35a0.92 0.92 0 0 1 0.92 -0.92h6.89a0.92 0.92 0 0 1 0.92 0.92v7.35'/><rect x='9.93' y='14.81' width='4.14' height='4.36' rx='0.92'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
