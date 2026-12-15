<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.25' cy='11.75' r='1.75'/><circle cx='12' cy='10' r='2'/><circle cx='18.75' cy='11.75' r='1.75'/><circle cx='8.5' cy='4.75' r='1.75'/><circle cx='15.5' cy='4.75' r='1.75'/><path d='M2.5 20.5v-2.75a2.75 2.75 0 0 1 5.5 0 2.75 2.75 0 0 1 4-2.45 2.75 2.75 0 0 1 4 2.45 2.75 2.75 0 0 1 5.5 0v2.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.25' cy='11.75' r='1.75'/><circle cx='12' cy='10' r='2'/><circle cx='18.75' cy='11.75' r='1.75'/><circle cx='8.5' cy='4.75' r='1.75'/><circle cx='15.5' cy='4.75' r='1.75'/><path d='M2.5 20.5v-2.75a2.75 2.75 0 0 1 5.5 0 2.75 2.75 0 0 1 4-2.45 2.75 2.75 0 0 1 4 2.45 2.75 2.75 0 0 1 5.5 0v2.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='5.25' cy='11.75' r='1.75'/><circle cx='12' cy='10' r='2'/><circle cx='18.75' cy='11.75' r='1.75'/><circle cx='8.5' cy='4.75' r='1.75'/><circle cx='15.5' cy='4.75' r='1.75'/><path d='M2.5 20.5v-2.75a2.75 2.75 0 0 1 5.5 0 2.75 2.75 0 0 1 4-2.45 2.75 2.75 0 0 1 4 2.45 2.75 2.75 0 0 1 5.5 0v2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.25' cy='11.75' r='1.75'/><circle cx='12' cy='10' r='2'/><circle cx='18.75' cy='11.75' r='1.75'/><circle cx='8.5' cy='4.75' r='1.75'/><circle cx='15.5' cy='4.75' r='1.75'/><path d='M2.5 20.5v-2.75a2.75 2.75 0 0 1 5.5 0 2.75 2.75 0 0 1 4-2.45 2.75 2.75 0 0 1 4 2.45 2.75 2.75 0 0 1 5.5 0v2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
