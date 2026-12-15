<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.07' y='4.25' width='13.87' height='15.5' rx='2.86'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='7.72' y='10.37' width='3.47' height='6.93' rx='0.82'/><rect x='12.82' y='10.37' width='3.47' height='6.93' rx='0.82'/><path d='M8.74 7.72l1.22 -1.22 1.22 1.22M12.82 6.49l1.22 1.22 1.22 -1.22'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.07' y='4.25' width='13.87' height='15.5' rx='2.86'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.72' y='10.37' width='3.47' height='6.93' rx='0.82' fill='black' stroke-width='1.5'/><rect x='12.82' y='10.37' width='3.47' height='6.93' rx='0.82' fill='black' stroke-width='1.5'/><path d='M8.74 7.72l1.22 -1.22 1.22 1.22M12.82 6.49l1.22 1.22 1.22 -1.22' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.07' y='4.25' width='13.87' height='15.5' rx='2.86'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.07' y='4.25' width='13.87' height='15.5' rx='2.86'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.07' y='4.25' width='13.87' height='15.5' rx='2.86'/><rect x='7.72' y='10.37' width='3.47' height='6.93' rx='0.82'/><rect x='12.82' y='10.37' width='3.47' height='6.93' rx='0.82'/><path d='M8.74 7.72l1.22 -1.22 1.22 1.22M12.82 6.49l1.22 1.22 1.22 -1.22'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
