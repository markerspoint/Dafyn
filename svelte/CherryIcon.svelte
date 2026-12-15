<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.46' cy='16.68' r='3.58'/><circle cx='16.54' cy='16.92' r='3.58'/><path d='M7.46 13.1C8.18 9.27 10.57 6.17 13.91 4.26M16.54 13.33c-0.24 -3.58 -1.19 -6.69 -2.63 -9.07'/><path d='M13.91 4.26c1.67 -1.05 3.73 -1.05 5.73 0.24-1.53 1.53 -3.73 1.53 -5.73 -0.24z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.55 15.96a2.15 2.15 0 0 1 1.19 -1.19' stroke-width='1.6'/><path d='M14.63 16.2a2.15 2.15 0 0 1 1.19 -1.19' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.46' cy='16.68' r='3.58'/><circle cx='16.54' cy='16.92' r='3.58'/><path d='M13.91 4.26c1.67 -1.05 3.73 -1.05 5.73 0.24-1.53 1.53 -3.73 1.53 -5.73 -0.24z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.46 13.1C8.18 9.27 10.57 6.17 13.91 4.26M16.54 13.33c-0.24 -3.58 -1.19 -6.69 -2.63 -9.07'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7.46' cy='16.68' r='3.58'/><circle cx='16.54' cy='16.92' r='3.58'/><path d='M13.91 4.26c1.67 -1.05 3.73 -1.05 5.73 0.24-1.53 1.53 -3.73 1.53 -5.73 -0.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.46' cy='16.68' r='3.58'/><circle cx='16.54' cy='16.92' r='3.58'/><path d='M7.46 13.1C8.18 9.27 10.57 6.17 13.91 4.26M16.54 13.33c-0.24 -3.58 -1.19 -6.69 -2.63 -9.07'/><path d='M13.91 4.26c1.67 -1.05 3.73 -1.05 5.73 0.24-1.53 1.53 -3.73 1.53 -5.73 -0.24z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
