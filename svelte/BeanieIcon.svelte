<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 14.76v-1.44a6.7 6.7 0 0 1 13.41 0V14.76z'/><rect x='4.34' y='14.76' width='15.32' height='5.75' rx='2.15'/><circle cx='12' cy='5.18' r='1.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.65 16.91v1.44M12 16.91v1.44M15.35 16.91v1.44'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.3 14.76v-1.44a6.7 6.7 0 0 1 13.41 0V14.76z'/><rect x='4.34' y='14.76' width='15.32' height='5.75' rx='2.15'/><circle cx='12' cy='5.18' r='1.68'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.86 14.76h16.28' stroke-width='1.5'/><path d='M8.65 16.91v1.44M12 16.91v1.44M15.35 16.91v1.44' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 14.76v-1.44a6.7 6.7 0 0 1 13.41 0V14.76z'/><rect x='4.34' y='14.76' width='15.32' height='5.75' rx='2.15'/><circle cx='12' cy='5.18' r='1.68'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.3 14.76v-1.44a6.7 6.7 0 0 1 13.41 0V14.76z'/><rect x='4.34' y='14.76' width='15.32' height='5.75' rx='2.15'/><circle cx='12' cy='5.18' r='1.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 14.76v-1.44a6.7 6.7 0 0 1 13.41 0V14.76z'/><rect x='4.34' y='14.76' width='15.32' height='5.75' rx='2.15'/><circle cx='12' cy='5.18' r='1.68'/><path d='M8.65 16.91v1.44M12 16.91v1.44M15.35 16.91v1.44'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
