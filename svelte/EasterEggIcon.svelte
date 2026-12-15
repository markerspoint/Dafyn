<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.59 0 6.7 5.03 6.7 9.58 0 4.31 -2.87 7.42 -6.7 7.42s-6.7 -3.11 -6.7 -7.42c0 -4.55 3.11 -9.58 6.7 -9.58z'/><path d='M5.39 12.36l2.21 1.44 2.21 -1.44 2.21 1.44 2.21 -1.44 2.21 1.44 2.21 -1.44'/><circle cx='12' cy='8.29' r='0.96' fill='currentColor' stroke='none'/><circle cx='12' cy='17.15' r='0.96' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.21 13.08l1.44 -0.86 2.2 1.44 2.2 -1.44 2.2 1.44 1.44 -0.86' stroke-width='1.6'/><circle cx='12' cy='8.29' r='1.15' fill='black' stroke='none'/><circle cx='12' cy='17.15' r='1.15' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.59 0 6.7 5.03 6.7 9.58 0 4.31 -2.87 7.42 -6.7 7.42s-6.7 -3.11 -6.7 -7.42c0 -4.55 3.11 -9.58 6.7 -9.58z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c3.59 0 6.7 5.03 6.7 9.58 0 4.31 -2.87 7.42 -6.7 7.42s-6.7 -3.11 -6.7 -7.42c0 -4.55 3.11 -9.58 6.7 -9.58z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.59 0 6.7 5.03 6.7 9.58 0 4.31 -2.87 7.42 -6.7 7.42s-6.7 -3.11 -6.7 -7.42c0 -4.55 3.11 -9.58 6.7 -9.58z'/><path d='M5.39 12.36l2.21 1.44 2.21 -1.44 2.21 1.44 2.21 -1.44 2.21 1.44 2.21 -1.44'/><circle cx='12' cy='8.29' r='0.96' fill='currentColor' stroke='none'/><circle cx='12' cy='17.15' r='0.96' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
