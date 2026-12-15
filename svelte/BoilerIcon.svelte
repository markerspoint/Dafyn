<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.57' y='3.5' width='12.86' height='17' rx='3.22'/><path d='M5.57 8.32h12.86'/><circle cx='9.01' cy='5.94' r='0.46' fill='currentColor'/><circle cx='12' cy='5.94' r='0.46' fill='currentColor'/><path d='M12 11.08c1.61 1.47 2.53 2.76 2.53 4.04a2.53 2.53 0 0 1 -5.05 0c0 -0.83 0.37 -1.56 1.01 -2.16 0.14 0.69 0.46 1.01 0.87 1.1-0.14 -1.06 0.18 -2.07 0.64 -2.99z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 8.32h12.86' stroke-width='1.5'/><circle cx='9.01' cy='5.94' r='0.92' fill='black' stroke='none'/><circle cx='12' cy='5.94' r='0.92' fill='black' stroke='none'/><path d='M12 11.08c1.61 1.47 2.53 2.76 2.53 4.04a2.53 2.53 0 0 1 -5.05 0c0 -0.83 0.37 -1.56 1.01 -2.16 0.14 0.69 0.46 1.01 0.87 1.1-0.14 -1.06 0.18 -2.07 0.64 -2.99z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.57' y='3.5' width='12.86' height='17' rx='3.22'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.57' y='3.5' width='12.86' height='17' rx='3.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.57' y='3.5' width='12.86' height='17' rx='3.22'/><path d='M5.57 8.32h12.86'/><circle cx='9.01' cy='5.94' r='0.46' fill='currentColor'/><circle cx='12' cy='5.94' r='0.46' fill='currentColor'/><path d='M12 11.08c1.61 1.47 2.53 2.76 2.53 4.04a2.53 2.53 0 0 1 -5.05 0c0 -0.83 0.37 -1.56 1.01 -2.16 0.14 0.69 0.46 1.01 0.87 1.1-0.14 -1.06 0.18 -2.07 0.64 -2.99z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
