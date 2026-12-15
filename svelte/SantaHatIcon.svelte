<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.47 16.18C5.72 9.29 9.17 3.87 13.85 3.87c2.46 0 3.94 1.48 4.53 3.94L16.56 9.29c0.89 1.97 1.38 4.19 1.72 6.9z'/><rect x='3.5' y='16.18' width='16.75' height='3.94' rx='1.97'/><circle cx='18.29' cy='10.27' r='2.22'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.98 16.18h13.8' stroke-width='1.5'/><circle cx='18.29' cy='10.27' r='2.22' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.47 16.18C5.72 9.29 9.17 3.87 13.85 3.87c2.46 0 3.94 1.48 4.53 3.94L16.56 9.29c0.89 1.97 1.38 4.19 1.72 6.9z'/><rect x='3.5' y='16.18' width='16.75' height='3.94' rx='1.97'/><circle cx='18.29' cy='10.27' r='2.22'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='18.29' cy='10.27' r='2.22'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.47 16.18C5.72 9.29 9.17 3.87 13.85 3.87c2.46 0 3.94 1.48 4.53 3.94L16.56 9.29c0.89 1.97 1.38 4.19 1.72 6.9z'/><rect x='3.5' y='16.18' width='16.75' height='3.94' rx='1.97'/><circle cx='18.29' cy='10.27' r='2.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.47 16.18C5.72 9.29 9.17 3.87 13.85 3.87c2.46 0 3.94 1.48 4.53 3.94L16.56 9.29c0.89 1.97 1.38 4.19 1.72 6.9z'/><rect x='3.5' y='16.18' width='16.75' height='3.94' rx='1.97'/><circle cx='18.29' cy='10.27' r='2.22'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
