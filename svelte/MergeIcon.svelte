<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.66' cy='4.99' r='2.11'/><circle cx='18.34' cy='4.99' r='2.11'/><path d='M5.66 7.1v1.59a4.23 4.23 0 0 0 1.59 3.28L12 15.83M18.34 7.1v1.59a4.23 4.23 0 0 1 -1.59 3.28L12 15.83v2.64'/><path d='M8.82 17.95l3.18 3.18 3.18 -3.18'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.09' cy='5.47' r='1.97'/><circle cx='17.91' cy='5.47' r='1.97'/><path d='M9.04 17.54h5.91l-2.96 2.96z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.09 7.44v1.48a3.94 3.94 0 0 0 1.48 3.06L12 15.57M17.91 7.44v1.48a3.94 3.94 0 0 1 -1.48 3.06L12 15.57v2.46' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='5.66' cy='4.99' r='2.11'/><circle cx='18.34' cy='4.99' r='2.11'/><path d='M8.82 17.95h6.34l-3.18 3.18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.66' cy='4.99' r='2.11'/><circle cx='18.34' cy='4.99' r='2.11'/><path d='M5.66 7.1v1.59a4.23 4.23 0 0 0 1.59 3.28L12 15.83M18.34 7.1v1.59a4.23 4.23 0 0 1 -1.59 3.28L12 15.83v2.64'/><path d='M8.82 17.95l3.18 3.18 3.18 -3.18'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.09' cy='5.47' r='1.97'/><circle cx='17.91' cy='5.47' r='1.97'/><path d='M9.04 17.54h5.91l-2.96 2.96z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.09 7.44v1.48a3.94 3.94 0 0 0 1.48 3.06L12 15.57M17.91 7.44v1.48a3.94 3.94 0 0 1 -1.48 3.06L12 15.57v2.46' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
