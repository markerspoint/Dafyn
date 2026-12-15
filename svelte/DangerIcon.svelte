<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a7.53 7.53 0 0 0 -7.53 7.53c0 2.38 1.07 4.23 2.67 5.34v1.7a2.43 2.43 0 0 0 2.43 2.43h4.86a2.43 2.43 0 0 0 2.43 -2.43V16.37c1.6 -1.12 2.67 -2.96 2.67 -5.34A7.53 7.53 0 0 0 12 3.5z'/><circle cx='9.09' cy='11.51' r='1.21' fill='currentColor'/><circle cx='14.91' cy='11.51' r='1.21' fill='currentColor'/><path d='M10.54 20.26v-2.19M13.46 20.26v-2.19'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.09' cy='11.51' r='2.19' fill='black' stroke='none'/><circle cx='14.91' cy='11.51' r='2.19' fill='black' stroke='none'/><path d='M10.54 20.26v-2.19M13.46 20.26v-2.19' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a7.53 7.53 0 0 0 -7.53 7.53c0 2.38 1.07 4.23 2.67 5.34v1.7a2.43 2.43 0 0 0 2.43 2.43h4.86a2.43 2.43 0 0 0 2.43 -2.43V16.37c1.6 -1.12 2.67 -2.96 2.67 -5.34A7.53 7.53 0 0 0 12 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5a7.53 7.53 0 0 0 -7.53 7.53c0 2.38 1.07 4.23 2.67 5.34v1.7a2.43 2.43 0 0 0 2.43 2.43h4.86a2.43 2.43 0 0 0 2.43 -2.43V16.37c1.6 -1.12 2.67 -2.96 2.67 -5.34A7.53 7.53 0 0 0 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a7.53 7.53 0 0 0 -7.53 7.53c0 2.38 1.07 4.23 2.67 5.34v1.7a2.43 2.43 0 0 0 2.43 2.43h4.86a2.43 2.43 0 0 0 2.43 -2.43V16.37c1.6 -1.12 2.67 -2.96 2.67 -5.34A7.53 7.53 0 0 0 12 3.5z'/><circle cx='9.09' cy='11.51' r='1.21' fill='currentColor'/><circle cx='14.91' cy='11.51' r='1.21' fill='currentColor'/><path d='M10.54 20.26v-2.19M13.46 20.26v-2.19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
