<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.29L13.25 5.59L13.75 8.62C15.5 6.94 18.5 5.25 21.5 5.92C20.25 7.95 20 10.31 20.25 13.01C18.75 12 17 12.34 16.25 14.36C15 13.69 13.75 15.04 13.25 17.4L12 19.09L10.75 17.4C10.25 15.04 9 13.69 7.75 14.36C7 12.34 5.25 12 3.75 13.01C4 10.31 3.75 7.95 2.5 5.92C5.5 5.25 8.5 6.94 10.25 8.62L10.75 5.59z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11' cy='11.25' r='.7' fill='black' stroke='none'/><circle cx='13' cy='11.25' r='.7' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.29L13.25 5.59L13.75 8.62C15.5 6.94 18.5 5.25 21.5 5.92C20.25 7.95 20 10.31 20.25 13.01C18.75 12 17 12.34 16.25 14.36C15 13.69 13.75 15.04 13.25 17.4L12 19.09L10.75 17.4C10.25 15.04 9 13.69 7.75 14.36C7 12.34 5.25 12 3.75 13.01C4 10.31 3.75 7.95 2.5 5.92C5.5 5.25 8.5 6.94 10.25 8.62L10.75 5.59z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 8.29L13.25 5.59L13.75 8.62C15.5 6.94 18.5 5.25 21.5 5.92C20.25 7.95 20 10.31 20.25 13.01C18.75 12 17 12.34 16.25 14.36C15 13.69 13.75 15.04 13.25 17.4L12 19.09L10.75 17.4C10.25 15.04 9 13.69 7.75 14.36C7 12.34 5.25 12 3.75 13.01C4 10.31 3.75 7.95 2.5 5.92C5.5 5.25 8.5 6.94 10.25 8.62L10.75 5.59z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.29L13.25 5.59L13.75 8.62C15.5 6.94 18.5 5.25 21.5 5.92C20.25 7.95 20 10.31 20.25 13.01C18.75 12 17 12.34 16.25 14.36C15 13.69 13.75 15.04 13.25 17.4L12 19.09L10.75 17.4C10.25 15.04 9 13.69 7.75 14.36C7 12.34 5.25 12 3.75 13.01C4 10.31 3.75 7.95 2.5 5.92C5.5 5.25 8.5 6.94 10.25 8.62L10.75 5.59z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
