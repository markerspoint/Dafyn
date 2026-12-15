<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5L3.5 9.25Q3.5 8.25 4.37 7.76L10.91 4.11Q12 3.5 13.09 4.11L19.63 7.76Q20.5 8.25 20.5 9.25L20.5 9.5Q20.5 10.5 19.5 10.5L4.5 10.5Q3.5 10.5 3.5 9.5z'/><path d='M6.25 13v4.5M10.25 13v4.5M13.75 13v4.5M17.75 13v4.5'/><rect x='3' y='17.75' width='18' height='2.75' rx='1.25'/><circle cx='12' cy='7.75' r='0.9' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='7.75' r='1.2' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5L3.5 9.25Q3.5 8.25 4.37 7.76L10.91 4.11Q12 3.5 13.09 4.11L19.63 7.76Q20.5 8.25 20.5 9.25L20.5 9.5Q20.5 10.5 19.5 10.5L4.5 10.5Q3.5 10.5 3.5 9.5z'/><rect x='3' y='17.75' width='18' height='2.75' rx='1.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 13v4.5M10.25 13v4.5M13.75 13v4.5M17.75 13v4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.5L3.5 9.25Q3.5 8.25 4.37 7.76L10.91 4.11Q12 3.5 13.09 4.11L19.63 7.76Q20.5 8.25 20.5 9.25L20.5 9.5Q20.5 10.5 19.5 10.5L4.5 10.5Q3.5 10.5 3.5 9.5z'/><rect x='3' y='17.75' width='18' height='2.75' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5L3.5 9.25Q3.5 8.25 4.37 7.76L10.91 4.11Q12 3.5 13.09 4.11L19.63 7.76Q20.5 8.25 20.5 9.25L20.5 9.5Q20.5 10.5 19.5 10.5L4.5 10.5Q3.5 10.5 3.5 9.5z'/><path d='M6.25 13v4.5M10.25 13v4.5M13.75 13v4.5M17.75 13v4.5'/><rect x='3' y='17.75' width='18' height='2.75' rx='1.25'/><circle cx='12' cy='7.75' r='0.9' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
