<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 20.5V6A2.5 2.5 0 0 1 8 3.5h8A2.5 2.5 0 0 1 18.5 6v14.5M3.5 20.5h17'/><path d='M6.23 4.17L12.03 5.52Q13 5.75 13 6.75L13 20.5Q13 21.25 12.25 21.18L6 20.55Q5.5 20.5 5.5 20L5.5 4.75Q5.5 4 6.23 4.17z'/><circle cx='11' cy='13' r='0.9' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11' cy='13' r='1.25' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.23 4.17L12.03 5.52Q13 5.75 13 6.75L13 20.5Q13 21.25 12.25 21.18L6 20.55Q5.5 20.5 5.5 20L5.5 4.75Q5.5 4 6.23 4.17z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 20.5V6A2.5 2.5 0 0 1 8 3.5h8A2.5 2.5 0 0 1 18.5 6v14.5M3.5 20.5h17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.23 4.17L12.03 5.52Q13 5.75 13 6.75L13 20.5Q13 21.25 12.25 21.18L6 20.55Q5.5 20.5 5.5 20L5.5 4.75Q5.5 4 6.23 4.17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 20.5V6A2.5 2.5 0 0 1 8 3.5h8A2.5 2.5 0 0 1 18.5 6v14.5M3.5 20.5h17'/><path d='M6.23 4.17L12.03 5.52Q13 5.75 13 6.75L13 20.5Q13 21.25 12.25 21.18L6 20.55Q5.5 20.5 5.5 20L5.5 4.75Q5.5 4 6.23 4.17z'/><circle cx='11' cy='13' r='0.9' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
