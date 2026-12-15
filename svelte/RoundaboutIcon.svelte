<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13.17' r='6.54'/><circle cx='12' cy='13.17' r='2.57'/><path d='M12 4.3V6.63M6.35 16.44l-2.85 1.63M17.65 16.44l2.85 1.63'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M18.54 13.17a6.54 6.54 0 1 1 -13.08 0 6.54 6.54 0 0 1 13.08 0zM14.57 13.17a2.57 2.57 0 1 0 -5.14 0 2.57 2.57 0 0 0 5.14 0z' fill-rule='evenodd'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13.17' r='2.57' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.54 13.17a6.54 6.54 0 1 1 -13.08 0 6.54 6.54 0 0 1 13.08 0zM14.57 13.17a2.57 2.57 0 1 0 -5.14 0 2.57 2.57 0 0 0 5.14 0z' fill-rule='evenodd'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.3V6.63M6.35 16.44l-2.85 1.63M17.65 16.44l2.85 1.63'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M18.54 13.17a6.54 6.54 0 1 1 -13.08 0 6.54 6.54 0 0 1 13.08 0zM14.57 13.17a2.57 2.57 0 1 0 -5.14 0 2.57 2.57 0 0 0 5.14 0z' fill-rule='evenodd'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13.17' r='6.54'/><circle cx='12' cy='13.17' r='2.57'/><path d='M12 4.3V6.63M6.35 16.44l-2.85 1.63M17.65 16.44l2.85 1.63'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
