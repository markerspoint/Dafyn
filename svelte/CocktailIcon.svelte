<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 4.9h13.51a0.93 0.93 0 0 1 0.7 1.58L12 13.98 4.55 6.48a0.93 0.93 0 0 1 0.7 -1.58z'/><path d='M12 13.98v6.52M8.51 20.5h6.99'/><path d='M11.53 7.22l4.42 -3.73'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='10.37' cy='8.16' r='1.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.25 4.9h13.51a0.93 0.93 0 0 1 0.7 1.58L12 13.98 4.55 6.48a0.93 0.93 0 0 1 0.7 -1.58z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.37' cy='8.16' r='1.4' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 4.9h13.51a0.93 0.93 0 0 1 0.7 1.58L12 13.98 4.55 6.48a0.93 0.93 0 0 1 0.7 -1.58z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13.98v6.52M8.51 20.5h6.99'/><path d='M13.63 5.5l2.33 -2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.25 4.9h13.51a0.93 0.93 0 0 1 0.7 1.58L12 13.98 4.55 6.48a0.93 0.93 0 0 1 0.7 -1.58z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 4.9h13.51a0.93 0.93 0 0 1 0.7 1.58L12 13.98 4.55 6.48a0.93 0.93 0 0 1 0.7 -1.58z'/><path d='M12 13.98v6.52M8.51 20.5h6.99'/><circle cx='10.37' cy='8.16' r='1.4'/><path d='M11.53 7.22l4.42 -3.73'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
