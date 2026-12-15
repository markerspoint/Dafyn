<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/><circle cx='8' cy='11.75' r='0.6' fill='currentColor'/><circle cx='12' cy='11.75' r='0.6' fill='currentColor'/><circle cx='16' cy='11.75' r='0.6' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8' cy='11.75' r='1.25' fill='black' stroke='none'/><circle cx='12' cy='11.75' r='1.25' fill='black' stroke='none'/><circle cx='16' cy='11.75' r='1.25' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/><circle cx='8' cy='11.75' r='0.6' fill='currentColor'/><circle cx='12' cy='11.75' r='0.6' fill='currentColor'/><circle cx='16' cy='11.75' r='0.6' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
