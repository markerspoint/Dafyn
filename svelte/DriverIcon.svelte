<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.1' r='2.6'/><path d='M3.5 20.27v-1.18a5.67 5.67 0 0 1 3.4 -5.19M20.5 20.27v-1.18a5.67 5.67 0 0 0 -3.4 -5.19'/><circle cx='12' cy='15.78' r='4.72'/><path d='M7.28 15.78h9.44M12 15.78v4.72'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='6.1' r='2.6'/><circle cx='12' cy='15.78' r='4.72'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='15.78' r='2.46' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.1' r='2.6'/><circle cx='12' cy='15.78' r='4.72'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.69 15.78h6.61M12 15.78v2.83'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.27v-1.18a5.67 5.67 0 0 1 3.4 -5.19M20.5 20.27v-1.18a5.67 5.67 0 0 0 -3.4 -5.19'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='6.1' r='2.6'/><circle cx='12' cy='15.78' r='4.72'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.1' r='2.6'/><path d='M3.5 20.27v-1.18a5.67 5.67 0 0 1 3.4 -5.19M20.5 20.27v-1.18a5.67 5.67 0 0 0 -3.4 -5.19'/><circle cx='12' cy='15.78' r='4.72'/><path d='M7.28 15.78h9.44M12 15.78v4.72'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
