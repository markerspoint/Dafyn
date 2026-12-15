<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 6.18h12.53a2.24 2.24 0 0 1 2.24 2.24v1.34a2.24 2.24 0 0 0 0 4.47V15.58a2.24 2.24 0 0 1 -2.24 2.24H5.74A2.24 2.24 0 0 1 3.5 15.58v-1.34a2.24 2.24 0 0 0 0 -4.47V8.42A2.24 2.24 0 0 1 5.74 6.18z'/><path d='M14.68 9.09v0.45M14.68 11.78v0.45M14.68 14.46v0.45'/><path d='M7.3 10.43h4.03M7.3 13.57h2.68'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.68 9.09v0.45M14.68 11.78v0.45M14.68 14.46v0.45'/><path d='M7.3 10.43h4.03M7.3 13.57h2.68'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 6.18h12.53a2.24 2.24 0 0 1 2.24 2.24v1.34a2.24 2.24 0 0 0 0 4.47V15.58a2.24 2.24 0 0 1 -2.24 2.24H5.74A2.24 2.24 0 0 1 3.5 15.58v-1.34a2.24 2.24 0 0 0 0 -4.47V8.42A2.24 2.24 0 0 1 5.74 6.18z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.74 6.18h12.53a2.24 2.24 0 0 1 2.24 2.24v1.34a2.24 2.24 0 0 0 0 4.47V15.58a2.24 2.24 0 0 1 -2.24 2.24H5.74A2.24 2.24 0 0 1 3.5 15.58v-1.34a2.24 2.24 0 0 0 0 -4.47V8.42A2.24 2.24 0 0 1 5.74 6.18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 6.18h12.53a2.24 2.24 0 0 1 2.24 2.24v1.34a2.24 2.24 0 0 0 0 4.47V15.58a2.24 2.24 0 0 1 -2.24 2.24H5.74A2.24 2.24 0 0 1 3.5 15.58v-1.34a2.24 2.24 0 0 0 0 -4.47V8.42A2.24 2.24 0 0 1 5.74 6.18z'/><path d='M14.68 9.09v0.45M14.68 11.78v0.45M14.68 14.46v0.45'/><path d='M7.3 10.43h4.03M7.3 13.57h2.68'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
