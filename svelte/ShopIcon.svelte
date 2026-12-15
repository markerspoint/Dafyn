<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.32 9.45L5.41 5.89Q5.73 4.87 6.81 4.87L17.19 4.87Q18.27 4.87 18.59 5.89L19.68 9.45Q20 10.48 18.91 10.48L5.09 10.48Q4 10.48 4.32 9.45z'/><path d='M5.52 10.92v6.05a2.16 2.16 0 0 0 2.16 2.16h8.64a2.16 2.16 0 0 0 2.16 -2.16v-6.05'/><path d='M10.06 5.73v3.89M13.94 5.73v3.89'/><path d='M8.33 13.29h3.03v3.03h-3.03z'/><path d='M13.94 19.13v-4.97h2.16v4.97'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.06 5.73v3.89M13.94 5.73v3.89' stroke-width='1.5'/><path d='M8.33 13.29h3.03v3.03h-3.03z' fill='black'/><path d='M13.94 19.13v-4.97h2.16v4.97z' fill='black'/><path d='M5.52 11.35h12.96' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.32 9.45L5.41 5.89Q5.73 4.87 6.81 4.87L17.19 4.87Q18.27 4.87 18.59 5.89L19.68 9.45Q20 10.48 18.91 10.48L5.09 10.48Q4 10.48 4.32 9.45z'/><rect x='5.52' y='9.19' width='12.96' height='9.94' rx='2.16'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.32 9.45L5.41 5.89Q5.73 4.87 6.81 4.87L17.19 4.87Q18.27 4.87 18.59 5.89L19.68 9.45Q20 10.48 18.91 10.48L5.09 10.48Q4 10.48 4.32 9.45z'/><rect x='5.52' y='9.19' width='12.96' height='9.94' rx='2.16'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.32 9.45L5.41 5.89Q5.73 4.87 6.81 4.87L17.19 4.87Q18.27 4.87 18.59 5.89L19.68 9.45Q20 10.48 18.91 10.48L5.09 10.48Q4 10.48 4.32 9.45z'/><path d='M5.52 10.92v6.05a2.16 2.16 0 0 0 2.16 2.16h8.64a2.16 2.16 0 0 0 2.16 -2.16v-6.05'/><path d='M10.06 5.73v3.89M13.94 5.73v3.89'/><path d='M8.33 13.29h3.03v3.03h-3.03z'/><path d='M13.94 19.13v-4.97h2.16v4.97'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
