<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.34' width='17' height='13.32' rx='3.45'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='6.49' y='8.32' width='7.81' height='7.35' rx='1.84'/><circle cx='17.28' cy='9.47' r='0.55' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/><circle cx='17.28' cy='12.23' r='0.55' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/><path d='M17.28 14.99h0'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='5.34' width='17' height='13.32' rx='3.45'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.49' y='8.32' width='7.81' height='7.35' rx='1.84' stroke-width='1.6'/><circle cx='17.28' cy='9.47' r='1.01' fill='black' stroke='none'/><circle cx='17.28' cy='12.23' r='1.01' fill='black' stroke='none'/><circle cx='17.28' cy='14.99' r='1.01' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.34' width='17' height='13.32' rx='3.45'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5.34' width='17' height='13.32' rx='3.45'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.34' width='17' height='13.32' rx='3.45'/><rect x='6.49' y='8.32' width='7.81' height='7.35' rx='1.84'/><circle cx='17.28' cy='9.47' r='0.55' fill='currentColor' stroke='none'/><circle cx='17.28' cy='12.23' r='0.55' fill='currentColor' stroke='none'/><path d='M17.28 14.99h0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
