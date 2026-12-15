<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 16.02h-0.23a1.38 1.38 0 0 1 -1.38 -1.38v-6.89a2.3 2.3 0 0 1 2.3 -2.3h5.97a2.3 2.3 0 0 1 2.3 2.3v8.27M9.7 16.02h4.59M14.07 8.89h2.94c0.51 0 0.96 0.23 1.29 0.64l1.84 2.44c0.23 0.28 0.37 0.64 0.37 1.01v2.34c0 0.37 -0.32 0.69 -0.69 0.69h-0.69'/><circle cx='7.41' cy='16.7' r='1.84'/><circle cx='16.59' cy='16.7' r='1.84'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.41' cy='16.7' r='3.45' stroke-width='1.5'/><circle cx='16.59' cy='16.7' r='3.45' stroke-width='1.5'/><path d='M14.07 9.35v5.51' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.45' width='10.57' height='10.57' rx='2.3'/><path d='M14.07 8.89h2.94c0.51 0 0.96 0.23 1.29 0.64l1.84 2.44c0.23 0.28 0.37 0.64 0.37 1.01v2.34c0 0.37 -0.32 0.69 -0.69 0.69h-5.74z'/><circle cx='7.41' cy='16.7' r='1.84'/><circle cx='16.59' cy='16.7' r='1.84'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5.45' width='10.57' height='10.57' rx='2.3'/><path d='M14.07 8.89h2.94c0.51 0 0.96 0.23 1.29 0.64l1.84 2.44c0.23 0.28 0.37 0.64 0.37 1.01v2.34c0 0.37 -0.32 0.69 -0.69 0.69h-5.74z'/><circle cx='7.41' cy='16.7' r='1.84'/><circle cx='16.59' cy='16.7' r='1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 16.02h-0.23a1.38 1.38 0 0 1 -1.38 -1.38v-6.89a2.3 2.3 0 0 1 2.3 -2.3h5.97a2.3 2.3 0 0 1 2.3 2.3v8.27M9.7 16.02h4.59M14.07 8.89h2.94c0.51 0 0.96 0.23 1.29 0.64l1.84 2.44c0.23 0.28 0.37 0.64 0.37 1.01v2.34c0 0.37 -0.32 0.69 -0.69 0.69h-0.69'/><circle cx='7.41' cy='16.7' r='1.84'/><circle cx='16.59' cy='16.7' r='1.84'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
