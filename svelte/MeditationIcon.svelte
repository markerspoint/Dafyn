<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.62' r='2.12'/><path d='M9.88 9.4h4.25a1.65 1.65 0 0 1 1.65 1.65V15.78H8.22v-4.72a1.65 1.65 0 0 1 1.65 -1.65z'/><rect x='3.97' y='16.25' width='16.06' height='4.25' rx='2.12'/><path d='M8.22 11.53 5.63 15.3M15.78 11.53l2.6 3.78'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='5.62' r='2.12'/><path d='M9.88 9.4h4.25a1.65 1.65 0 0 1 1.65 1.65V15.78H8.22v-4.72a1.65 1.65 0 0 1 1.65 -1.65z'/><rect x='3.97' y='16.25' width='16.06' height='4.25' rx='2.12'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.97 16.15h16.06' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.62' r='2.12'/><path d='M9.88 9.4h4.25a1.65 1.65 0 0 1 1.65 1.65V15.78H8.22v-4.72a1.65 1.65 0 0 1 1.65 -1.65z'/><rect x='3.97' y='16.25' width='16.06' height='4.25' rx='2.12'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.22 11.53 5.63 15.3M15.78 11.53l2.6 3.78'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='5.62' r='2.12'/><path d='M9.88 9.4h4.25a1.65 1.65 0 0 1 1.65 1.65V15.78H8.22v-4.72a1.65 1.65 0 0 1 1.65 -1.65z'/><rect x='3.97' y='16.25' width='16.06' height='4.25' rx='2.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.62' r='2.12'/><path d='M9.88 9.4h4.25a1.65 1.65 0 0 1 1.65 1.65V15.78H8.22v-4.72a1.65 1.65 0 0 1 1.65 -1.65z'/><rect x='3.97' y='16.25' width='16.06' height='4.25' rx='2.12'/><path d='M8.22 11.53 5.63 15.3M15.78 11.53l2.6 3.78'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
