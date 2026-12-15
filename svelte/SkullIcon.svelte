<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c4.37 0 7.29 3.16 7.29 7.29 0 2.43 -0.97 4.13 -2.43 5.1v2.67a1.94 1.94 0 0 1 -1.94 1.94H9.09a1.94 1.94 0 0 1 -1.94 -1.94v-2.67C5.69 14.91 4.71 13.21 4.71 10.78 4.71 6.65 7.63 3.5 12 3.5z'/><circle cx='9.09' cy='11.27' r='1.7'/><circle cx='14.91' cy='11.27' r='1.7'/><path d='M10.54 18.07v2.43M13.46 18.07v2.43'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.09' cy='11.27' r='1.46' fill='black'/><circle cx='14.91' cy='11.27' r='1.46' fill='black'/><path d='M10.54 18.31v2.91M13.46 18.31v2.91' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c4.37 0 7.29 3.16 7.29 7.29 0 2.43 -0.97 4.13 -2.43 5.1v2.67a1.94 1.94 0 0 1 -1.94 1.94H9.09a1.94 1.94 0 0 1 -1.94 -1.94v-2.67C5.69 14.91 4.71 13.21 4.71 10.78 4.71 6.65 7.63 3.5 12 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c4.37 0 7.29 3.16 7.29 7.29 0 2.43 -0.97 4.13 -2.43 5.1v2.67a1.94 1.94 0 0 1 -1.94 1.94H9.09a1.94 1.94 0 0 1 -1.94 -1.94v-2.67C5.69 14.91 4.71 13.21 4.71 10.78 4.71 6.65 7.63 3.5 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c4.37 0 7.29 3.16 7.29 7.29 0 2.43 -0.97 4.13 -2.43 5.1v2.67a1.94 1.94 0 0 1 -1.94 1.94H9.09a1.94 1.94 0 0 1 -1.94 -1.94v-2.67C5.69 14.91 4.71 13.21 4.71 10.78 4.71 6.65 7.63 3.5 12 3.5z'/><circle cx='9.09' cy='11.27' r='1.7'/><circle cx='14.91' cy='11.27' r='1.7'/><path d='M10.54 18.07v2.43M13.46 18.07v2.43'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
