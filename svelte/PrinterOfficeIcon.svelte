<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.41 7.86V5.34A1.61 1.61 0 0 1 9.01 3.73h5.97A1.61 1.61 0 0 1 16.59 5.34V7.86'/><rect x='3.5' y='7.86' width='17' height='8.73' rx='3.22'/><path d='M7.41 16.59v2.3A1.38 1.38 0 0 0 8.78 20.27h6.43a1.38 1.38 0 0 0 1.38 -1.38V16.59'/><path d='M7.18 13.15h9.65M16.36 10.62h0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.18 13.15h9.65' stroke-width='1.6'/><path d='M16.36 10.62h0.01' stroke-width='2.2'/><path d='M7.86 17.05h8.27' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.41 7.86V5.34A1.61 1.61 0 0 1 9.01 3.73h5.97A1.61 1.61 0 0 1 16.59 5.34V7.86z'/><rect x='3.5' y='7.86' width='17' height='8.73' rx='3.22'/><path d='M7.41 16.59h9.19v2.3a1.38 1.38 0 0 1 -1.38 1.38h-6.43A1.38 1.38 0 0 1 7.41 18.89z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.41 7.86V5.34A1.61 1.61 0 0 1 9.01 3.73h5.97A1.61 1.61 0 0 1 16.59 5.34V7.86z'/><rect x='3.5' y='7.86' width='17' height='8.73' rx='3.22'/><path d='M7.41 16.59h9.19v2.3a1.38 1.38 0 0 1 -1.38 1.38h-6.43A1.38 1.38 0 0 1 7.41 18.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.41 7.86V5.34A1.61 1.61 0 0 1 9.01 3.73h5.97A1.61 1.61 0 0 1 16.59 5.34V7.86'/><rect x='3.5' y='7.86' width='17' height='8.73' rx='3.22'/><path d='M7.41 16.59v2.3A1.38 1.38 0 0 0 8.78 20.27h6.43a1.38 1.38 0 0 0 1.38 -1.38V16.59'/><path d='M7.18 13.15h9.65M16.36 10.62h0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
