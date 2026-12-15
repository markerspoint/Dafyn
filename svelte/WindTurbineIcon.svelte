<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.47Q15.45 7.41 12 3.5Q11.08 6.95 12 9.47z'/><path d='M13.4 11.88Q13.46 15.91 18.56 14.88Q16.04 12.35 13.4 11.88z'/><path d='M10.6 11.88Q7.09 9.93 5.44 14.88Q8.88 13.95 10.6 11.88z'/><circle cx='12' cy='11.08' r='1.61'/><path d='M10.85 13.15h2.3l1.15 7.35h-4.59z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='11.08' r='0.69' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.47Q15.45 7.41 12 3.5Q11.08 6.95 12 9.47z'/><path d='M13.4 11.88Q13.46 15.91 18.56 14.88Q16.04 12.35 13.4 11.88z'/><path d='M10.6 11.88Q7.09 9.93 5.44 14.88Q8.88 13.95 10.6 11.88z'/><circle cx='12' cy='11.08' r='1.61'/><path d='M10.85 13.15h2.3l1.15 7.35h-4.59z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 9.47Q15.45 7.41 12 3.5Q11.08 6.95 12 9.47z'/><path d='M13.4 11.88Q13.46 15.91 18.56 14.88Q16.04 12.35 13.4 11.88z'/><path d='M10.6 11.88Q7.09 9.93 5.44 14.88Q8.88 13.95 10.6 11.88z'/><circle cx='12' cy='11.08' r='1.61'/><path d='M10.85 13.15h2.3l1.15 7.35h-4.59z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.47Q15.45 7.41 12 3.5Q11.08 6.95 12 9.47z'/><path d='M13.4 11.88Q13.46 15.91 18.56 14.88Q16.04 12.35 13.4 11.88z'/><path d='M10.6 11.88Q7.09 9.93 5.44 14.88Q8.88 13.95 10.6 11.88z'/><circle cx='12' cy='11.08' r='1.61'/><path d='M10.85 13.15h2.3l1.15 7.35h-4.59z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
