<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.57' r='3.07'/><rect x='8.69' y='9.64' width='6.61' height='1.89' rx='0.94'/><path d='M10.58 11.53l-1.18 5.43M13.42 11.53l1.18 5.43'/><rect x='5.86' y='16.96' width='12.28' height='3.54' rx='1.77'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='6.57' r='3.07'/><rect x='8.69' y='9.64' width='6.61' height='1.89' rx='0.94'/><path d='M10.58 11.53h2.83l1.18 5.43h-5.19z'/><rect x='5.86' y='16.96' width='12.28' height='3.54' rx='1.77'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 16.96h8.5' stroke-width='1.5'/><path d='M9.64 9.64h4.72' stroke-width='1.3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.57' r='3.07'/><rect x='8.69' y='9.64' width='6.61' height='1.89' rx='0.94'/><path d='M10.58 11.53h2.83l1.18 5.43h-5.19z'/><rect x='5.86' y='16.96' width='12.28' height='3.54' rx='1.77'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='6.57' r='3.07'/><rect x='8.69' y='9.64' width='6.61' height='1.89' rx='0.94'/><path d='M10.58 11.53h2.83l1.18 5.43h-5.19z'/><rect x='5.86' y='16.96' width='12.28' height='3.54' rx='1.77'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.57' r='3.07'/><rect x='8.69' y='9.64' width='6.61' height='1.89' rx='0.94'/><path d='M10.58 11.53l-1.18 5.43M13.42 11.53l1.18 5.43'/><rect x='5.86' y='16.96' width='12.28' height='3.54' rx='1.77'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
