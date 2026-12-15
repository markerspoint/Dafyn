<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.63' r='3.68'/><path d='M3.5 19.58v-0.23A5.51 5.51 0 0 1 9.01 13.84H11.31'/><circle cx='16.59' cy='16.13' r='2.76'/><path d='M18.66 18.2l1.84 1.84'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='9.7' cy='7.63' r='3.68'/><path d='M3.5 19.35A5.51 5.51 0 0 1 9.01 13.84H12.69v5.74H3.5z'/><circle cx='16.59' cy='16.13' r='2.76'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.05' cy='16.59' r='5.15' stroke-width='1.6'/><circle cx='16.59' cy='16.13' r='1.01' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.63' r='3.68'/><path d='M3.5 19.35A5.51 5.51 0 0 1 9.01 13.84H12.69v5.74H3.5z'/><circle cx='16.59' cy='16.13' r='2.76'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.66 18.2l1.84 1.84'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.7' cy='7.63' r='3.68'/><path d='M3.5 19.35A5.51 5.51 0 0 1 9.01 13.84H12.69v5.74H3.5z'/><circle cx='16.59' cy='16.13' r='2.76'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.7' cy='7.63' r='3.68'/><path d='M3.5 19.58v-0.23A5.51 5.51 0 0 1 9.01 13.84H11.31'/><circle cx='16.59' cy='16.13' r='2.76'/><path d='M18.66 18.2l1.84 1.84'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
