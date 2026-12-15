<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.33 15.68H6.26a2.76 2.76 0 0 1 -2.76 -2.76V7.4a2.76 2.76 0 0 1 2.76 -2.76H16.37a2.76 2.76 0 0 1 2.76 2.76V10.46'/><circle cx='17.28' cy='16.13' r='3.22'/><path d='M17.28 14.76v1.61l1.01 0.74'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='9.93' cy='10.16' r='2.07'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='4.65' width='15.62' height='11.03' rx='2.76'/><circle cx='17.28' cy='16.13' r='3.22'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.28' cy='16.13' r='4.82' stroke-width='1.5'/><circle cx='9.93' cy='10.16' r='2.07'/><path d='M17.28 14.76v1.61l1.01 0.74' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.65' width='15.62' height='11.03' rx='2.76'/><circle cx='17.28' cy='16.13' r='3.22'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4.65' width='15.62' height='11.03' rx='2.76'/><circle cx='17.28' cy='16.13' r='3.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.33 15.68H6.26a2.76 2.76 0 0 1 -2.76 -2.76V7.4a2.76 2.76 0 0 1 2.76 -2.76H16.37a2.76 2.76 0 0 1 2.76 2.76V10.46'/><circle cx='9.93' cy='10.16' r='2.07'/><circle cx='17.28' cy='16.13' r='3.22'/><path d='M17.28 14.76v1.61l1.01 0.74'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
