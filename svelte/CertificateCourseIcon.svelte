<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.31' width='17' height='12.86' rx='3.22'/><circle cx='15.68' cy='12.81' r='2.53'/><path d='M14.3 15.11v4.59l1.38 -0.92 1.38 0.92v-4.59'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M6.95 8.21h7.35M6.95 11.66h3.68'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='4.31' width='17' height='12.86' rx='3.22'/><path d='M14.3 15.11v4.59l1.38 -0.92 1.38 0.92v-4.59z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.95 8.21h7.35M6.95 11.66h3.68'/><circle cx='15.68' cy='12.81' r='2.53' stroke-width='4.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.31' width='17' height='12.86' rx='3.22'/><path d='M14.3 15.11v4.59l1.38 -0.92 1.38 0.92v-4.59z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.68' cy='12.81' r='2.53'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4.31' width='17' height='12.86' rx='3.22'/><path d='M14.3 15.11v4.59l1.38 -0.92 1.38 0.92v-4.59z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.31' width='17' height='12.86' rx='3.22'/><circle cx='15.68' cy='12.81' r='2.53'/><path d='M14.3 15.11v4.59l1.38 -0.92 1.38 0.92v-4.59'/><path d='M6.95 8.21h7.35M6.95 11.66h3.68'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
