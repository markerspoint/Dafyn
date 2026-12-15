<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25a7.75 7.75 0 0 0-7.75 7.75c0 2.45 1.1 4.35 2.75 5.5v1.75a2.5 2.5 0 0 0 2.5 2.5h5a2.5 2.5 0 0 0 2.5-2.5V16.5c1.65-1.15 2.75-3.05 2.75-5.5A7.75 7.75 0 0 0 12 3.25z'/><circle cx='9' cy='11.5' r='1.25' fill='currentColor'/><circle cx='15' cy='11.5' r='1.25' fill='currentColor'/><path d='M10.5 20.5v-2.25M13.5 20.5v-2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='11.5' r='2.25' fill='black' stroke='none'/><circle cx='15' cy='11.5' r='2.25' fill='black' stroke='none'/><path d='M10.5 20.5v-2.25M13.5 20.5v-2.25' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25a7.75 7.75 0 0 0-7.75 7.75c0 2.45 1.1 4.35 2.75 5.5v1.75a2.5 2.5 0 0 0 2.5 2.5h5a2.5 2.5 0 0 0 2.5-2.5V16.5c1.65-1.15 2.75-3.05 2.75-5.5A7.75 7.75 0 0 0 12 3.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.25a7.75 7.75 0 0 0-7.75 7.75c0 2.45 1.1 4.35 2.75 5.5v1.75a2.5 2.5 0 0 0 2.5 2.5h5a2.5 2.5 0 0 0 2.5-2.5V16.5c1.65-1.15 2.75-3.05 2.75-5.5A7.75 7.75 0 0 0 12 3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25a7.75 7.75 0 0 0-7.75 7.75c0 2.45 1.1 4.35 2.75 5.5v1.75a2.5 2.5 0 0 0 2.5 2.5h5a2.5 2.5 0 0 0 2.5-2.5V16.5c1.65-1.15 2.75-3.05 2.75-5.5A7.75 7.75 0 0 0 12 3.25z'/><circle cx='9' cy='11.5' r='1.25' fill='currentColor'/><circle cx='15' cy='11.5' r='1.25' fill='currentColor'/><path d='M10.5 20.5v-2.25M13.5 20.5v-2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
