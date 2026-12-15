<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 18.5L2.75 11.5Q2.75 10 4.04 9.23L10.71 5.27Q12 4.5 13.29 5.27L19.96 9.23Q21.25 10 21.25 11.5L21.25 18.5Q21.25 20.5 19.25 20.5L4.75 20.5Q2.75 20.5 2.75 18.5z'/><path d='M7.25 20.5v-8a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v8'/><rect x='9.75' y='15.75' width='4.5' height='4.75' rx='1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 20.5v-8a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v8z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 18.5L2.75 11.5Q2.75 10 4.04 9.23L10.71 5.27Q12 4.5 13.29 5.27L19.96 9.23Q21.25 10 21.25 11.5L21.25 18.5Q21.25 20.5 19.25 20.5L4.75 20.5Q2.75 20.5 2.75 18.5z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.75' y='15.75' width='4.5' height='4.75' rx='1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 18.5L2.75 11.5Q2.75 10 4.04 9.23L10.71 5.27Q12 4.5 13.29 5.27L19.96 9.23Q21.25 10 21.25 11.5L21.25 18.5Q21.25 20.5 19.25 20.5L4.75 20.5Q2.75 20.5 2.75 18.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 18.5L2.75 11.5Q2.75 10 4.04 9.23L10.71 5.27Q12 4.5 13.29 5.27L19.96 9.23Q21.25 10 21.25 11.5L21.25 18.5Q21.25 20.5 19.25 20.5L4.75 20.5Q2.75 20.5 2.75 18.5z'/><path d='M7.25 20.5v-8a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v8'/><rect x='9.75' y='15.75' width='4.5' height='4.75' rx='1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
