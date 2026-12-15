<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.3 19.15V6.44A2.19 2.19 0 0 1 8.49 4.25h7.01A2.19 2.19 0 0 1 17.7 6.44v12.71M4.55 19.15h14.9'/><path d='M6.94 4.84L12.03 6.02Q12.88 6.22 12.88 7.1L12.88 19.15Q12.88 19.81 12.22 19.75L6.74 19.19Q6.3 19.15 6.3 18.71L6.3 5.35Q6.3 4.69 6.94 4.84z'/><circle cx='11.12' cy='12.58' r='0.79' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.12' cy='12.58' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.94 4.84L12.03 6.02Q12.88 6.22 12.88 7.1L12.88 19.15Q12.88 19.81 12.22 19.75L6.74 19.19Q6.3 19.15 6.3 18.71L6.3 5.35Q6.3 4.69 6.94 4.84z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.3 19.15V6.44A2.19 2.19 0 0 1 8.49 4.25h7.01A2.19 2.19 0 0 1 17.7 6.44v12.71M4.55 19.15h14.9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.94 4.84L12.03 6.02Q12.88 6.22 12.88 7.1L12.88 19.15Q12.88 19.81 12.22 19.75L6.74 19.19Q6.3 19.15 6.3 18.71L6.3 5.35Q6.3 4.69 6.94 4.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.3 19.15V6.44A2.19 2.19 0 0 1 8.49 4.25h7.01A2.19 2.19 0 0 1 17.7 6.44v12.71M4.55 19.15h14.9'/><path d='M6.94 4.84L12.03 6.02Q12.88 6.22 12.88 7.1L12.88 19.15Q12.88 19.81 12.22 19.75L6.74 19.19Q6.3 19.15 6.3 18.71L6.3 5.35Q6.3 4.69 6.94 4.84z'/><circle cx='11.12' cy='12.58' r='0.79' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
