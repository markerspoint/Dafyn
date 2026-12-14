<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.38 4.68A2.15 2.15 0 0 1 18.23 7.47A2.15 2.15 0 0 1 19.7 12A2.15 2.15 0 0 1 18.23 16.53A2.15 2.15 0 0 1 14.38 19.32A2.15 2.15 0 0 1 9.62 19.32A2.15 2.15 0 0 1 5.77 16.53A2.15 2.15 0 0 1 4.3 12A2.15 2.15 0 0 1 5.77 7.47A2.15 2.15 0 0 1 9.62 4.68A2.15 2.15 0 0 1 14.38 4.68z'/><circle cx='12' cy='12' r='4.25'/><circle cx='12' cy='12' r='1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4.25' stroke-width='1.6'/><circle cx='12' cy='12' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.38 4.68A2.15 2.15 0 0 1 18.23 7.47A2.15 2.15 0 0 1 19.7 12A2.15 2.15 0 0 1 18.23 16.53A2.15 2.15 0 0 1 14.38 19.32A2.15 2.15 0 0 1 9.62 19.32A2.15 2.15 0 0 1 5.77 16.53A2.15 2.15 0 0 1 4.3 12A2.15 2.15 0 0 1 5.77 7.47A2.15 2.15 0 0 1 9.62 4.68A2.15 2.15 0 0 1 14.38 4.68z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M14.38 4.68A2.15 2.15 0 0 1 18.23 7.47A2.15 2.15 0 0 1 19.7 12A2.15 2.15 0 0 1 18.23 16.53A2.15 2.15 0 0 1 14.38 19.32A2.15 2.15 0 0 1 9.62 19.32A2.15 2.15 0 0 1 5.77 16.53A2.15 2.15 0 0 1 4.3 12A2.15 2.15 0 0 1 5.77 7.47A2.15 2.15 0 0 1 9.62 4.68A2.15 2.15 0 0 1 14.38 4.68z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.38 4.68A2.15 2.15 0 0 1 18.23 7.47A2.15 2.15 0 0 1 19.7 12A2.15 2.15 0 0 1 18.23 16.53A2.15 2.15 0 0 1 14.38 19.32A2.15 2.15 0 0 1 9.62 19.32A2.15 2.15 0 0 1 5.77 16.53A2.15 2.15 0 0 1 4.3 12A2.15 2.15 0 0 1 5.77 7.47A2.15 2.15 0 0 1 9.62 4.68A2.15 2.15 0 0 1 14.38 4.68z'/><circle cx='12' cy='12' r='4.25'/><circle cx='12' cy='12' r='1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
