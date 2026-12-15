<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 4.5Q12 6 11 4.5L10.28 3.42Q10 3 9.5 3L8.75 3Q8.25 3 8.09 3.47L7.07 6.55Q6.75 7.5 7.15 8.42L8.1 10.58Q8.5 11.5 8.05 12.39L4.56 19.38Q4 20.5 5.25 20.5L12 20.5L18.75 20.5Q20 20.5 19.44 19.38L15.95 12.39Q15.5 11.5 15.9 10.58L16.85 8.42Q17.25 7.5 16.93 6.55L15.91 3.47Q15.75 3 15.25 3L14.5 3Q14 3 13.72 3.42z'/><path d='M8.5 11.5h7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 11.5h8' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 4.5Q12 6 11 4.5L10.28 3.42Q10 3 9.5 3L8.75 3Q8.25 3 8.09 3.47L7.07 6.55Q6.75 7.5 7.15 8.42L8.1 10.58Q8.5 11.5 8.05 12.39L4.56 19.38Q4 20.5 5.25 20.5L12 20.5L18.75 20.5Q20 20.5 19.44 19.38L15.95 12.39Q15.5 11.5 15.9 10.58L16.85 8.42Q17.25 7.5 16.93 6.55L15.91 3.47Q15.75 3 15.25 3L14.5 3Q14 3 13.72 3.42z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13 4.5Q12 6 11 4.5L10.28 3.42Q10 3 9.5 3L8.75 3Q8.25 3 8.09 3.47L7.07 6.55Q6.75 7.5 7.15 8.42L8.1 10.58Q8.5 11.5 8.05 12.39L4.56 19.38Q4 20.5 5.25 20.5L12 20.5L18.75 20.5Q20 20.5 19.44 19.38L15.95 12.39Q15.5 11.5 15.9 10.58L16.85 8.42Q17.25 7.5 16.93 6.55L15.91 3.47Q15.75 3 15.25 3L14.5 3Q14 3 13.72 3.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 4.5Q12 6 11 4.5L10.28 3.42Q10 3 9.5 3L8.75 3Q8.25 3 8.09 3.47L7.07 6.55Q6.75 7.5 7.15 8.42L8.1 10.58Q8.5 11.5 8.05 12.39L4.56 19.38Q4 20.5 5.25 20.5L12 20.5L18.75 20.5Q20 20.5 19.44 19.38L15.95 12.39Q15.5 11.5 15.9 10.58L16.85 8.42Q17.25 7.5 16.93 6.55L15.91 3.47Q15.75 3 15.25 3L14.5 3Q14 3 13.72 3.42z'/><path d='M8.5 11.5h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
