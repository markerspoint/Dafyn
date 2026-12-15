<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='5.07' width='15.5' height='13.87' rx='2.86'/><path d='M7.92 8.33v2.86M7.92 14.45v1.22M12 11.18v4.49M12 8.33v-0.01M16.08 8.33v4.08M16.08 15.67v0.01'/><rect x='7.11' y='12.41' width='1.63' height='0.82' rx='0.41' fill='currentColor'/><rect x='11.18' y='8.74' width='1.63' height='0.82' rx='0.41' fill='currentColor'/><rect x='15.26' y='14.04' width='1.63' height='0.82' rx='0.41' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.92 8.33v7.34M12 8.33v7.34M16.08 8.33v7.34' stroke-width='1.5'/><rect x='7.11' y='12.41' width='1.63' height='0.82' rx='0.41' fill='black'/><rect x='11.18' y='8.74' width='1.63' height='0.82' rx='0.41' fill='black'/><rect x='15.26' y='14.04' width='1.63' height='0.82' rx='0.41' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='5.07' width='15.5' height='13.87' rx='2.86'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='5.07' width='15.5' height='13.87' rx='2.86'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='5.07' width='15.5' height='13.87' rx='2.86'/><path d='M7.92 8.33v2.86M7.92 14.45v1.22M12 11.18v4.49M12 8.33v-0.01M16.08 8.33v4.08M16.08 15.67v0.01'/><rect x='7.11' y='12.41' width='1.63' height='0.82' rx='0.41' fill='currentColor'/><rect x='11.18' y='8.74' width='1.63' height='0.82' rx='0.41' fill='currentColor'/><rect x='15.26' y='14.04' width='1.63' height='0.82' rx='0.41' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
