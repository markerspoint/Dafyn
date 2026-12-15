<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.51 16.85V7.14a3.64 3.64 0 0 1 7.29 0V9.57l2.43 -1.46a1.55 1.55 0 0 1 1.85 2.43L14.77 14.42v2.43z'/><rect x='5.54' y='16.85' width='10.2' height='3.64' rx='1.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.94 4.95V9.57M11.37 4.95V9.57'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.51 16.85V7.14a3.64 3.64 0 0 1 7.29 0V9.57l2.43 -1.46a1.55 1.55 0 0 1 1.85 2.43L14.77 14.42v2.43z'/><rect x='5.54' y='16.85' width='10.2' height='3.64' rx='1.46'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.57 16.85h12.14' stroke-width='1.5'/><path d='M8.94 4.95V9.57M11.37 4.95V9.57' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.51 16.85V7.14a3.64 3.64 0 0 1 7.29 0V9.57l2.43 -1.46a1.55 1.55 0 0 1 1.85 2.43L14.77 14.42v2.43z'/><rect x='5.54' y='16.85' width='10.2' height='3.64' rx='1.46'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.51 16.85V7.14a3.64 3.64 0 0 1 7.29 0V9.57l2.43 -1.46a1.55 1.55 0 0 1 1.85 2.43L14.77 14.42v2.43z'/><rect x='5.54' y='16.85' width='10.2' height='3.64' rx='1.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.51 16.85V7.14a3.64 3.64 0 0 1 7.29 0V9.57l2.43 -1.46a1.55 1.55 0 0 1 1.85 2.43L14.77 14.42v2.43z'/><rect x='5.54' y='16.85' width='10.2' height='3.64' rx='1.46'/><path d='M8.94 4.95V9.57M11.37 4.95V9.57'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
