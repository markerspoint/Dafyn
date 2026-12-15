<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.49A2.28 2.28 0 0 1 6.53 7.21h1.37l1.19 -1.82a0.91 0.91 0 0 1 0.77 -0.46h4.29a0.91 0.91 0 0 1 0.77 0.46l1.19 1.82H17.47a2.28 2.28 0 0 1 2.28 2.28v7.29A2.28 2.28 0 0 1 17.47 19.06H6.53a2.28 2.28 0 0 1 -2.28 -2.28z'/><circle cx='12' cy='12.91' r='3.19'/><path d='M16.56 10.17h0.46'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12.91' r='3.19' fill='black' stroke-width='1.6'/><path d='M16.56 10.17h0.46'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.49A2.28 2.28 0 0 1 6.53 7.21h1.37l1.19 -1.82a0.91 0.91 0 0 1 0.77 -0.46h4.29a0.91 0.91 0 0 1 0.77 0.46l1.19 1.82H17.47a2.28 2.28 0 0 1 2.28 2.28v7.29A2.28 2.28 0 0 1 17.47 19.06H6.53a2.28 2.28 0 0 1 -2.28 -2.28z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 9.49A2.28 2.28 0 0 1 6.53 7.21h1.37l1.19 -1.82a0.91 0.91 0 0 1 0.77 -0.46h4.29a0.91 0.91 0 0 1 0.77 0.46l1.19 1.82H17.47a2.28 2.28 0 0 1 2.28 2.28v7.29A2.28 2.28 0 0 1 17.47 19.06H6.53a2.28 2.28 0 0 1 -2.28 -2.28z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.49A2.28 2.28 0 0 1 6.53 7.21h1.37l1.19 -1.82a0.91 0.91 0 0 1 0.77 -0.46h4.29a0.91 0.91 0 0 1 0.77 0.46l1.19 1.82H17.47a2.28 2.28 0 0 1 2.28 2.28v7.29A2.28 2.28 0 0 1 17.47 19.06H6.53a2.28 2.28 0 0 1 -2.28 -2.28z'/><circle cx='12' cy='12.91' r='3.19'/><path d='M16.56 10.17h0.46'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
