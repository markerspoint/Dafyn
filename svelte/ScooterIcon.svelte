<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.69' cy='17.47' r='2.19'/><circle cx='18.31' cy='17.47' r='2.19'/><path d='M7.87 15.52h8.74'/><path d='M16.61 15.52 18.31 4.35M15.89 4.35h4.37M18.31 15.28v2.19'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='5.69' cy='17.47' r='2.19'/><circle cx='18.31' cy='17.47' r='2.19'/><path d='M7.87 15.52h8.74z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.69' cy='17.47' r='0.49' fill='black'/><circle cx='18.31' cy='17.47' r='0.49' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.69' cy='17.47' r='2.19'/><circle cx='18.31' cy='17.47' r='2.19'/><path d='M7.87 15.52h8.74z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.61 14.31 18.31 4.35M15.89 4.35h4.37M17.83 14.79v2.67'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='5.69' cy='17.47' r='2.19'/><circle cx='18.31' cy='17.47' r='2.19'/><path d='M7.87 15.52h8.74z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.69' cy='17.47' r='2.19'/><circle cx='18.31' cy='17.47' r='2.19'/><path d='M7.87 15.52h8.74'/><path d='M16.61 15.52 18.31 4.35M15.89 4.35h4.37M18.31 15.28v2.19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
