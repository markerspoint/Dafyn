<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9Q15.75 6.75 12 2.5Q11 6.25 12 9z'/><path d='M13.52 11.62Q13.59 16 19.14 14.88Q16.4 12.13 13.52 11.62z'/><path d='M10.48 11.62Q6.66 9.5 4.86 14.88Q8.6 13.87 10.48 11.62z'/><circle cx='12' cy='10.75' r='1.75'/><path d='M10.75 13h2.5l1.25 8h-5z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='10.75' r='.75' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9Q15.75 6.75 12 2.5Q11 6.25 12 9z'/><path d='M13.52 11.62Q13.59 16 19.14 14.88Q16.4 12.13 13.52 11.62z'/><path d='M10.48 11.62Q6.66 9.5 4.86 14.88Q8.6 13.87 10.48 11.62z'/><circle cx='12' cy='10.75' r='1.75'/><path d='M10.75 13h2.5l1.25 8h-5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 9Q15.75 6.75 12 2.5Q11 6.25 12 9z'/><path d='M13.52 11.62Q13.59 16 19.14 14.88Q16.4 12.13 13.52 11.62z'/><path d='M10.48 11.62Q6.66 9.5 4.86 14.88Q8.6 13.87 10.48 11.62z'/><circle cx='12' cy='10.75' r='1.75'/><path d='M10.75 13h2.5l1.25 8h-5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9Q15.75 6.75 12 2.5Q11 6.25 12 9z'/><path d='M13.52 11.62Q13.59 16 19.14 14.88Q16.4 12.13 13.52 11.62z'/><path d='M10.48 11.62Q6.66 9.5 4.86 14.88Q8.6 13.87 10.48 11.62z'/><circle cx='12' cy='10.75' r='1.75'/><path d='M10.75 13h2.5l1.25 8h-5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
