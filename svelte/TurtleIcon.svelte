<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.41C3.5 9.59 6.48 6.15 9.92 6.15s6.42 3.44 6.42 8.26z'/><path d='M16.12 10.51a2.29 2.29 0 1 1 0.23 2.29'/><path d='M5.34 14.41v2.06a1.38 1.38 0 0 0 2.75 0V14.41M11.76 14.41v2.06a1.38 1.38 0 0 0 2.75 0V14.41'/><path d='M4.65 11.2h10.55'/><path d='M18.64 10.97v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.41h12.85' stroke-width='1.5'/><path d='M4.65 11.2h10.55'/><path d='M18.64 10.97v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.41C3.5 9.59 6.48 6.15 9.92 6.15s6.42 3.44 6.42 8.26z'/><circle cx='18.18' cy='11.43' r='2.29'/><path d='M5.34 14.41v2.06a1.38 1.38 0 0 0 2.75 0V14.41z'/><path d='M11.76 14.41v2.06a1.38 1.38 0 0 0 2.75 0V14.41z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 14.41C3.5 9.59 6.48 6.15 9.92 6.15s6.42 3.44 6.42 8.26z'/><circle cx='18.18' cy='11.43' r='2.29'/><path d='M5.34 14.41v2.06a1.38 1.38 0 0 0 2.75 0V14.41z'/><path d='M11.76 14.41v2.06a1.38 1.38 0 0 0 2.75 0V14.41z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.41C3.5 9.59 6.48 6.15 9.92 6.15s6.42 3.44 6.42 8.26z'/><path d='M16.12 10.51a2.29 2.29 0 1 1 0.23 2.29'/><path d='M5.34 14.41v2.06a1.38 1.38 0 0 0 2.75 0V14.41M11.76 14.41v2.06a1.38 1.38 0 0 0 2.75 0V14.41'/><path d='M4.65 11.2h10.55'/><path d='M18.64 10.97v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
