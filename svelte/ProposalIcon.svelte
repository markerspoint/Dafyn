<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='3.35'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.07 7.18h5.86'/><path d='M12 9.49a2.51 2.51 0 0 0 -1.47 4.57V14.93h2.93v-0.88A2.51 2.51 0 0 0 12 9.49z'/><path d='M10.95 16.82h2.09'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='3.35'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.07 7.18h5.86'/><path d='M12 9.49a2.51 2.51 0 0 0 -1.47 4.57V14.93h2.93v-0.88A2.51 2.51 0 0 0 12 9.49z' fill='black' stroke-width='1.5'/><path d='M10.95 16.82h2.09' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='3.35'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='3.35'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='3.35'/><path d='M9.07 7.18h5.86'/><path d='M12 9.49a2.51 2.51 0 0 0 -1.47 4.57V14.93h2.93v-0.88A2.51 2.51 0 0 0 12 9.49z'/><path d='M10.95 16.82h2.09'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
