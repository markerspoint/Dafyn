<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.44 9.64v-0.24A5.43 5.43 0 0 1 9.88 3.97h4.25A5.43 5.43 0 0 1 19.56 9.4v0.24z'/><rect x='3.5' y='12.47' width='17' height='1.42' rx='0.71'/><path d='M4.92 16.72h14.17v0.47a2.83 2.83 0 0 1 -2.83 2.83h-8.5a2.83 2.83 0 0 1 -2.83 -2.83z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.11' cy='6.81' r='0.76' fill='black' stroke='none'/><circle cx='13.89' cy='6.81' r='0.76' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.44 9.64v-0.24A5.43 5.43 0 0 1 9.88 3.97h4.25A5.43 5.43 0 0 1 19.56 9.4v0.24z'/><rect x='3.5' y='12.47' width='17' height='1.42' rx='0.71'/><path d='M4.92 16.72h14.17v0.47a2.83 2.83 0 0 1 -2.83 2.83h-8.5a2.83 2.83 0 0 1 -2.83 -2.83z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.44 9.64v-0.24A5.43 5.43 0 0 1 9.88 3.97h4.25A5.43 5.43 0 0 1 19.56 9.4v0.24z'/><rect x='3.5' y='12.47' width='17' height='1.42' rx='0.71'/><path d='M4.92 16.72h14.17v0.47a2.83 2.83 0 0 1 -2.83 2.83h-8.5a2.83 2.83 0 0 1 -2.83 -2.83z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.44 9.64v-0.24A5.43 5.43 0 0 1 9.88 3.97h4.25A5.43 5.43 0 0 1 19.56 9.4v0.24z'/><rect x='3.5' y='12.47' width='17' height='1.42' rx='0.71'/><path d='M4.92 16.72h14.17v0.47a2.83 2.83 0 0 1 -2.83 2.83h-8.5a2.83 2.83 0 0 1 -2.83 -2.83z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
