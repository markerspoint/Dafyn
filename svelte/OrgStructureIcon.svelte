<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.42' r='2.53'/><circle cx='5.67' cy='18.59' r='2.53'/><circle cx='18.33' cy='18.59' r='2.53'/><path d='M12 8.46v3.3M5.67 15.55v-1.77a2.03 2.03 0 0 1 2.03 -2.03h8.62a2.03 2.03 0 0 1 2.03 2.03v1.77'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.87' r='2.36'/><circle cx='6.1' cy='18.14' r='2.36'/><circle cx='17.9' cy='18.14' r='2.36'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.7v3.07M6.1 15.31v-1.65a1.89 1.89 0 0 1 1.89 -1.89h8.03a1.89 1.89 0 0 1 1.89 1.89v1.65' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='5.42' r='2.53'/><circle cx='5.67' cy='18.59' r='2.53'/><circle cx='18.33' cy='18.59' r='2.53'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.42' r='2.53'/><circle cx='5.67' cy='18.59' r='2.53'/><circle cx='18.33' cy='18.59' r='2.53'/><path d='M12 8.46v3.3M5.67 15.55v-1.77a2.03 2.03 0 0 1 2.03 -2.03h8.62a2.03 2.03 0 0 1 2.03 2.03v1.77'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.87' r='2.36'/><circle cx='6.1' cy='18.14' r='2.36'/><circle cx='17.9' cy='18.14' r='2.36'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.7v3.07M6.1 15.31v-1.65a1.89 1.89 0 0 1 1.89 -1.89h8.03a1.89 1.89 0 0 1 1.89 1.89v1.65' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
