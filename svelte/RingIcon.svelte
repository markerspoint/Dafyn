<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.08 6.13Q8.75 5.75 9.02 5.33L10.23 3.42Q10.5 3 11 3L13 3Q13.5 3 13.77 3.42L14.98 5.33Q15.25 5.75 14.92 6.13L12.33 9.12Q12 9.5 11.67 9.12z'/><circle cx='12' cy='14.5' r='6.5'/><path d='M8.75 5.75h6.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='14.5' r='4.25' fill='black' stroke='none'/><path d='M8.75 5.75h6.5' stroke-width='1.5'/><path d='M10 9.25h4' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.08 6.13Q8.75 5.75 9.02 5.33L10.23 3.42Q10.5 3 11 3L13 3Q13.5 3 13.77 3.42L14.98 5.33Q15.25 5.75 14.92 6.13L12.33 9.12Q12 9.5 11.67 9.12z'/><circle cx='12' cy='14.5' r='6.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.08 6.13Q8.75 5.75 9.02 5.33L10.23 3.42Q10.5 3 11 3L13 3Q13.5 3 13.77 3.42L14.98 5.33Q15.25 5.75 14.92 6.13L12.33 9.12Q12 9.5 11.67 9.12z'/><circle cx='12' cy='14.5' r='6.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.08 6.13Q8.75 5.75 9.02 5.33L10.23 3.42Q10.5 3 11 3L13 3Q13.5 3 13.77 3.42L14.98 5.33Q15.25 5.75 14.92 6.13L12.33 9.12Q12 9.5 11.67 9.12z'/><circle cx='12' cy='14.5' r='6.5'/><path d='M8.75 5.75h6.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
