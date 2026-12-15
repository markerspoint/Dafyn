<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.98'/><path d='M19 12L21.12 12M16.96 16.96L18.45 18.45M12 19L12 21.12M7.04 16.96L5.55 18.45M5 12L2.88 12M7.04 7.04L5.55 5.55M12 5L12 2.88M16.96 7.04L18.45 5.55'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.71'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.52 12L20.5 12M16.62 16.62L18.01 18.01M12 18.52L12 20.5M7.38 16.62L5.99 18.01M5.48 12L3.5 12M7.38 7.38L5.99 5.99M12 5.48L12 3.5M16.62 7.38L18.01 5.99' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='3.98'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.98'/><path d='M19 12L21.12 12M16.96 16.96L18.45 18.45M12 19L12 21.12M7.04 16.96L5.55 18.45M5 12L2.88 12M7.04 7.04L5.55 5.55M12 5L12 2.88M16.96 7.04L18.45 5.55'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.71'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.52 12L20.5 12M16.62 16.62L18.01 18.01M12 18.52L12 20.5M7.38 16.62L5.99 18.01M5.48 12L3.5 12M7.38 7.38L5.99 5.99M12 5.48L12 3.5M16.62 7.38L18.01 5.99' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.71'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.52 12L20.5 12M16.62 16.62L18.01 18.01M12 18.52L12 20.5M7.38 16.62L5.99 18.01M5.48 12L3.5 12M7.38 7.38L5.99 5.99M12 5.48L12 3.5M16.62 7.38L18.01 5.99' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
