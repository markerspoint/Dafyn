<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 17.63L3.5 11.08Q3.5 9.62 4.71 8.82L10.79 4.83Q12 4.03 13.21 4.83L19.29 8.82Q20.5 9.62 20.5 11.08L20.5 17.63Q20.5 19.58 18.56 19.58L5.44 19.58Q3.5 19.58 3.5 17.63z'/><path d='M7.14 19.58v-6.8a0.97 0.97 0 0 1 0.97 -0.97h7.77a0.97 0.97 0 0 1 0.97 0.97v6.8'/><path d='M7.39 14.72h9.23M7.39 17.39h9.23'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.14 19.58v-6.8a0.97 0.97 0 0 1 0.97 -0.97h7.77a0.97 0.97 0 0 1 0.97 0.97v6.8'/><path d='M7.39 14.72h9.23M7.39 17.39h9.23'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 17.63L3.5 11.08Q3.5 9.62 4.71 8.82L10.79 4.83Q12 4.03 13.21 4.83L19.29 8.82Q20.5 9.62 20.5 11.08L20.5 17.63Q20.5 19.58 18.56 19.58L5.44 19.58Q3.5 19.58 3.5 17.63z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 17.63L3.5 11.08Q3.5 9.62 4.71 8.82L10.79 4.83Q12 4.03 13.21 4.83L19.29 8.82Q20.5 9.62 20.5 11.08L20.5 17.63Q20.5 19.58 18.56 19.58L5.44 19.58Q3.5 19.58 3.5 17.63z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 17.63L3.5 11.08Q3.5 9.62 4.71 8.82L10.79 4.83Q12 4.03 13.21 4.83L19.29 8.82Q20.5 9.62 20.5 11.08L20.5 17.63Q20.5 19.58 18.56 19.58L5.44 19.58Q3.5 19.58 3.5 17.63z'/><path d='M7.14 19.58v-6.8a0.97 0.97 0 0 1 0.97 -0.97h7.77a0.97 0.97 0 0 1 0.97 0.97v6.8'/><path d='M7.39 14.72h9.23M7.39 17.39h9.23'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
