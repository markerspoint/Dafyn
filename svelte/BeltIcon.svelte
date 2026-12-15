<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.18' y='7.3' width='7.16' height='9.39' rx='2.01'/><path d='M6.18 9.54h-0.22a2.46 2.46 0 0 0 0 4.92h0.22'/><path d='M13.34 9.54h4.7a2.46 2.46 0 0 1 0 4.92H13.34'/><path d='M9.76 12h3.58'/><circle cx='17.14' cy='12' r='0.76' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.2' y='9.32' width='3.13' height='5.37' rx='1.12' stroke-width='1.5'/><circle cx='17.14' cy='12' r='0.98' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.54' width='17' height='4.92' rx='2.46'/><rect x='6.18' y='7.3' width='7.16' height='9.39' rx='2.01'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.76 12h4.03'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='9.54' width='17' height='4.92' rx='2.46'/><rect x='6.18' y='7.3' width='7.16' height='9.39' rx='2.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.18' y='7.3' width='7.16' height='9.39' rx='2.01'/><path d='M6.18 9.54h-0.22a2.46 2.46 0 0 0 0 4.92h0.22'/><path d='M13.34 9.54h4.7a2.46 2.46 0 0 1 0 4.92H13.34'/><path d='M9.76 12h3.58'/><circle cx='17.14' cy='12' r='0.76' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
