<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.2 9.51h15.62a1.05 1.05 0 0 0 0.53 -1.96l-7.8 -4.54a1.05 1.05 0 0 0 -1.05 0l-7.8 4.54a1.05 1.05 0 0 0 0.53 1.96z'/><path d='M6.19 11.88v4.74M9.89 11.88v4.74M14.11 11.88v4.74M17.81 11.88v4.74'/><rect x='3.03' y='18.48' width='17.94' height='2.64' rx='1.32'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 9.68h14.55a0.98 0.98 0 0 0 0.49 -1.83l-7.27 -4.23a0.98 0.98 0 0 0 -0.98 0l-7.27 4.23a0.98 0.98 0 0 0 0.49 1.83z'/><rect x='3.64' y='18.04' width='16.71' height='2.46' rx='1.23'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.59 11.89v4.42M10.03 11.89v4.42M13.97 11.89v4.42M17.41 11.89v4.42' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.2 9.51h15.62a1.05 1.05 0 0 0 0.53 -1.96l-7.8 -4.54a1.05 1.05 0 0 0 -1.05 0l-7.8 4.54a1.05 1.05 0 0 0 0.53 1.96z'/><rect x='3.03' y='18.48' width='17.94' height='2.64' rx='1.32'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.2 9.51h15.62a1.05 1.05 0 0 0 0.53 -1.96l-7.8 -4.54a1.05 1.05 0 0 0 -1.05 0l-7.8 4.54a1.05 1.05 0 0 0 0.53 1.96z'/><path d='M6.19 11.88v4.74M9.89 11.88v4.74M14.11 11.88v4.74M17.81 11.88v4.74'/><rect x='3.03' y='18.48' width='17.94' height='2.64' rx='1.32'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 9.68h14.55a0.98 0.98 0 0 0 0.49 -1.83l-7.27 -4.23a0.98 0.98 0 0 0 -0.98 0l-7.27 4.23a0.98 0.98 0 0 0 0.49 1.83z'/><rect x='3.64' y='18.04' width='16.71' height='2.46' rx='1.23'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.59 11.89v4.42M10.03 11.89v4.42M13.97 11.89v4.42M17.41 11.89v4.42' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
