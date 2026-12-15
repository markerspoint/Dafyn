<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.46' width='15.5' height='9.9' rx='3.01'/><path d='M12 14.36v2.15M12 16.52l-3.88 3.01M12 16.52l3.88 3.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12' cy='9.41' r='2.58'/><circle cx='16.52' cy='7.26' r='0.78' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='4.46' width='15.5' height='9.9' rx='3.01'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.41' r='2.58' stroke-width='1.8'/><circle cx='16.52' cy='7.26' r='0.95' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.46' width='15.5' height='9.9' rx='3.01'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.36v2.15M12 16.52l-3.88 3.01M12 16.52l3.88 3.01'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.46' width='15.5' height='9.9' rx='3.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.46' width='15.5' height='9.9' rx='3.01'/><circle cx='12' cy='9.41' r='2.58'/><circle cx='16.52' cy='7.26' r='0.78' fill='currentColor' stroke='none'/><path d='M12 14.36v2.15M12 16.52l-3.88 3.01M12 16.52l3.88 3.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
