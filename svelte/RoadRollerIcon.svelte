<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.38' cy='15.88' r='3.89'/><rect x='11.75' y='10.05' width='8.74' height='5.34' rx='1.94'/><circle cx='17.1' cy='17.58' r='2.19'/><circle cx='7.38' cy='15.88' r='0.97'/><path d='M13.7 10.05V5.2a0.97 0.97 0 0 1 0.97 -0.97h4.37a0.97 0.97 0 0 1 0.97 0.97v4.86'/><path d='M7.38 15.88l2.91 -5.83h1.46'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.38' cy='15.88' r='0.97'/><path d='M12.24 15.4h7.77' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.38' cy='15.88' r='3.89'/><rect x='11.75' y='10.05' width='8.74' height='5.34' rx='1.94'/><circle cx='17.1' cy='17.58' r='2.19'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.7 10.05V5.2a0.97 0.97 0 0 1 0.97 -0.97h4.37a0.97 0.97 0 0 1 0.97 0.97v4.86'/><path d='M7.38 15.88l2.91 -5.83h1.46'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7.38' cy='15.88' r='3.89'/><rect x='11.75' y='10.05' width='8.74' height='5.34' rx='1.94'/><circle cx='17.1' cy='17.58' r='2.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.38' cy='15.88' r='3.89'/><rect x='11.75' y='10.05' width='8.74' height='5.34' rx='1.94'/><circle cx='17.1' cy='17.58' r='2.19'/><circle cx='7.38' cy='15.88' r='0.97'/><path d='M13.7 10.05V5.2a0.97 0.97 0 0 1 0.97 -0.97h4.37a0.97 0.97 0 0 1 0.97 0.97v4.86'/><path d='M7.38 15.88l2.91 -5.83h1.46'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
