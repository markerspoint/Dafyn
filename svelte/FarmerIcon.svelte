<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.22 8.1V6.45A2.36 2.36 0 0 1 10.58 4.09h2.83A2.36 2.36 0 0 1 15.78 6.45V8.1h3.78a0.94 0.94 0 0 1 0 1.89H4.44a0.94 0.94 0 0 1 0 -1.89z'/><path d='M9.02 11.41a3.07 3.07 0 0 0 5.97 0'/><path d='M5.39 19.91v-0.24A4.01 4.01 0 0 1 9.4 15.66h5.19A4.01 4.01 0 0 1 18.61 19.67v0.24'/><path d='M8.22 6.92h7.56'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 11.03h9.44' stroke-width='1.3'/><path d='M8.22 6.92h7.56' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.22 8.1V6.45A2.36 2.36 0 0 1 10.58 4.09h2.83A2.36 2.36 0 0 1 15.78 6.45V8.1h3.78a0.94 0.94 0 0 1 0 1.89H4.44a0.94 0.94 0 0 1 0 -1.89z'/><circle cx='12' cy='10.7' r='3.07'/><path d='M5.39 19.91v-0.24A4.01 4.01 0 0 1 9.4 15.66h5.19A4.01 4.01 0 0 1 18.61 19.67v0.24z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.22 8.1V6.45A2.36 2.36 0 0 1 10.58 4.09h2.83A2.36 2.36 0 0 1 15.78 6.45V8.1h3.78a0.94 0.94 0 0 1 0 1.89H4.44a0.94 0.94 0 0 1 0 -1.89z'/><circle cx='12' cy='10.7' r='3.07'/><path d='M5.39 19.91v-0.24A4.01 4.01 0 0 1 9.4 15.66h5.19A4.01 4.01 0 0 1 18.61 19.67v0.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.22 8.1V6.45A2.36 2.36 0 0 1 10.58 4.09h2.83A2.36 2.36 0 0 1 15.78 6.45V8.1h3.78a0.94 0.94 0 0 1 0 1.89H4.44a0.94 0.94 0 0 1 0 -1.89z'/><path d='M9.02 11.41a3.07 3.07 0 0 0 5.97 0'/><path d='M5.39 19.91v-0.24A4.01 4.01 0 0 1 9.4 15.66h5.19A4.01 4.01 0 0 1 18.61 19.67v0.24'/><path d='M8.22 6.92h7.56'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
