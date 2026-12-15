<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.33h13.69l-2.12 4.96a1.89 1.89 0 0 1 -1.75 1.18H7.37a1.89 1.89 0 0 1 -1.75 -1.18z'/><circle cx='7.28' cy='15.54' r='2.12'/><path d='M15.31 10.11L20.5 7.28M7.28 15.54L8.93 12.47M12.94 12.47l0.71 4.72'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 6.33h13.69l-2.12 4.96a1.89 1.89 0 0 1 -1.75 1.18H7.37a1.89 1.89 0 0 1 -1.75 -1.18z'/><circle cx='7.28' cy='15.54' r='2.12'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.28' cy='15.54' r='0.76' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.33h13.69l-2.12 4.96a1.89 1.89 0 0 1 -1.75 1.18H7.37a1.89 1.89 0 0 1 -1.75 -1.18z'/><circle cx='7.28' cy='15.54' r='2.12'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.31 10.11L20.5 7.28M7.28 15.54L8.93 12.47M12.94 12.47l0.71 4.72'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 6.33h13.69l-2.12 4.96a1.89 1.89 0 0 1 -1.75 1.18H7.37a1.89 1.89 0 0 1 -1.75 -1.18z'/><circle cx='7.28' cy='15.54' r='2.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.33h13.69l-2.12 4.96a1.89 1.89 0 0 1 -1.75 1.18H7.37a1.89 1.89 0 0 1 -1.75 -1.18z'/><circle cx='7.28' cy='15.54' r='2.12'/><path d='M15.31 10.11L20.5 7.28M7.28 15.54L8.93 12.47M12.94 12.47l0.71 4.72'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
