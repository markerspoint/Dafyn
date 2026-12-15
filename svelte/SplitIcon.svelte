<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.09' cy='18.53' r='1.97'/><circle cx='17.91' cy='18.53' r='1.97'/><path d='M6.09 16.56v-1.48a3.94 3.94 0 0 1 1.48 -3.06L12 8.43M17.91 16.56v-1.48a3.94 3.94 0 0 0 -1.48 -3.06L12 8.43V5.97'/><path d='M9.04 6.46l2.96 -2.96 2.96 2.96'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.09' cy='18.53' r='1.97'/><circle cx='17.91' cy='18.53' r='1.97'/><path d='M9.04 6.46h5.91l-2.96 -2.96z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.09 16.56v-1.48a3.94 3.94 0 0 1 1.48 -3.06L12 8.43M17.91 16.56v-1.48a3.94 3.94 0 0 0 -1.48 -3.06L12 8.43V5.97' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.09' cy='18.53' r='1.97'/><circle cx='17.91' cy='18.53' r='1.97'/><path d='M9.04 6.46h5.91l-2.96 -2.96z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.09' cy='18.53' r='1.97'/><circle cx='17.91' cy='18.53' r='1.97'/><path d='M6.09 16.56v-1.48a3.94 3.94 0 0 1 1.48 -3.06L12 8.43M17.91 16.56v-1.48a3.94 3.94 0 0 0 -1.48 -3.06L12 8.43V5.97'/><path d='M9.04 6.46l2.96 -2.96 2.96 2.96'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.09' cy='18.53' r='1.97'/><circle cx='17.91' cy='18.53' r='1.97'/><path d='M9.04 6.46h5.91l-2.96 -2.96z'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.09 16.56v-1.48a3.94 3.94 0 0 1 1.48 -3.06L12 8.43M17.91 16.56v-1.48a3.94 3.94 0 0 0 -1.48 -3.06L12 8.43V5.97' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
