<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.58Q6.31 6.12 3.5 11.65Q7.91 10.57 12 8.58z'/><path d='M12 8.58Q17.69 6.12 20.5 11.65Q16.09 10.57 12 8.58z'/><path d='M12 8.58Q10.68 3.45 5.39 3.62Q8.98 5.72 12 8.58z'/><path d='M12 8.58Q13.32 3.45 18.61 3.62Q15.02 5.72 12 8.58z'/><path d='M11.06 9.53h1.89c0.57 3.78 0.38 7.56 -0.57 10.86h-2.83c1.04 -3.31 1.51 -7.08 1.51 -10.86z'/><path d='M6.81 20.39h9.44'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.58Q6.31 6.12 3.5 11.65Q7.91 10.57 12 8.58z'/><path d='M12 8.58Q17.69 6.12 20.5 11.65Q16.09 10.57 12 8.58z'/><path d='M12 8.58Q10.68 3.45 5.39 3.62Q8.98 5.72 12 8.58z'/><path d='M12 8.58Q13.32 3.45 18.61 3.62Q15.02 5.72 12 8.58z'/><path d='M11.06 9.53h1.89c0.57 3.78 0.38 7.56 -0.57 10.86h-2.83c1.04 -3.31 1.51 -7.08 1.51 -10.86z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 20.39h9.44'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 8.58Q6.31 6.12 3.5 11.65Q7.91 10.57 12 8.58z'/><path d='M12 8.58Q17.69 6.12 20.5 11.65Q16.09 10.57 12 8.58z'/><path d='M12 8.58Q10.68 3.45 5.39 3.62Q8.98 5.72 12 8.58z'/><path d='M12 8.58Q13.32 3.45 18.61 3.62Q15.02 5.72 12 8.58z'/><path d='M11.06 9.53h1.89c0.57 3.78 0.38 7.56 -0.57 10.86h-2.83c1.04 -3.31 1.51 -7.08 1.51 -10.86z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.58Q6.31 6.12 3.5 11.65Q7.91 10.57 12 8.58z'/><path d='M12 8.58Q17.69 6.12 20.5 11.65Q16.09 10.57 12 8.58z'/><path d='M12 8.58Q10.68 3.45 5.39 3.62Q8.98 5.72 12 8.58z'/><path d='M12 8.58Q13.32 3.45 18.61 3.62Q15.02 5.72 12 8.58z'/><path d='M11.06 9.53h1.89c0.57 3.78 0.38 7.56 -0.57 10.86h-2.83c1.04 -3.31 1.51 -7.08 1.51 -10.86z'/><path d='M6.81 20.39h9.44'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
