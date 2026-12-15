<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75L13.82 7.61L18.54 5.46L16.39 10.18L21.25 12L16.39 13.82L18.54 18.54L13.82 16.39L12 21.25L10.18 16.39L5.46 18.54L7.61 13.82L2.75 12L7.61 10.18L5.46 5.46L10.18 7.61z'/><circle cx='12' cy='12' r='1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.75' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75L13.82 7.61L18.54 5.46L16.39 10.18L21.25 12L16.39 13.82L18.54 18.54L13.82 16.39L12 21.25L10.18 16.39L5.46 18.54L7.61 13.82L2.75 12L7.61 10.18L5.46 5.46L10.18 7.61z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75L13.82 7.61L18.54 5.46L16.39 10.18L21.25 12L16.39 13.82L18.54 18.54L13.82 16.39L12 21.25L10.18 16.39L5.46 18.54L7.61 13.82L2.75 12L7.61 10.18L5.46 5.46L10.18 7.61z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75L13.82 7.61L18.54 5.46L16.39 10.18L21.25 12L16.39 13.82L18.54 18.54L13.82 16.39L12 21.25L10.18 16.39L5.46 18.54L7.61 13.82L2.75 12L7.61 10.18L5.46 5.46L10.18 7.61z'/><circle cx='12' cy='12' r='1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
