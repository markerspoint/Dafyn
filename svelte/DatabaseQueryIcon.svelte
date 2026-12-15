<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 6.91c0 -1.33 2.57 -2.44 5.76 -2.44s5.76 1.11 5.76 2.44v3.32M4.25 6.91v10.19c0 1.33 2.57 2.44 5.76 2.44 0.66 0 1.33 -0.04 1.9 -0.13'/><path d='M4.25 6.91c0 1.33 2.57 2.44 5.76 2.44s5.76 -1.11 5.76 -2.44'/><circle cx='15.77' cy='15.54' r='2.88'/><path d='M17.89 17.67 19.75 19.53'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 6.91c0 1.33 2.57 2.44 5.76 2.44s5.76 -1.11 5.76 -2.44' stroke-width='1.5'/><circle cx='15.77' cy='15.54' r='2.88' fill='black' stroke-width='5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 6.91c0 -1.33 2.57 -2.44 5.76 -2.44s5.76 1.11 5.76 2.44v10.19c0 1.33 -2.57 2.44 -5.76 2.44s-5.76 -1.11 -5.76 -2.44z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.77' cy='15.54' r='2.88'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.77' cy='15.54' r='2.88'/><path d='M17.89 17.67 19.75 19.53'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 6.91c0 -1.33 2.57 -2.44 5.76 -2.44s5.76 1.11 5.76 2.44v10.19c0 1.33 -2.57 2.44 -5.76 2.44s-5.76 -1.11 -5.76 -2.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 6.91c0 -1.33 2.57 -2.44 5.76 -2.44s5.76 1.11 5.76 2.44v3.32M4.25 6.91v10.19c0 1.33 2.57 2.44 5.76 2.44 0.66 0 1.33 -0.04 1.9 -0.13'/><path d='M4.25 6.91c0 1.33 2.57 2.44 5.76 2.44s5.76 -1.11 5.76 -2.44'/><circle cx='15.77' cy='15.54' r='2.88'/><path d='M17.89 17.67 19.75 19.53'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
