<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 3.22Q12 2.53 12.61 3.22L16.25 7.22Q16.86 7.91 15.94 7.91L8.06 7.91Q7.14 7.91 7.75 7.22Z'/><path d='M12.61 20.78Q12 21.47 11.39 20.78L7.75 16.78Q7.14 16.09 8.06 16.09L15.94 16.09Q16.86 16.09 16.25 16.78Z'/><path d='M12 7.91V16.09'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.43 3.82Q12 3.18 12.57 3.82L15.96 7.55Q16.53 8.19 15.67 8.19L8.33 8.19Q7.47 8.19 8.04 7.55Z'/><path d='M12.57 20.18Q12 20.82 11.43 20.18L8.04 16.45Q7.47 15.81 8.33 15.81L15.67 15.81Q16.53 15.81 15.96 16.45Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.19V15.81' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.39 3.22Q12 2.53 12.61 3.22L16.25 7.22Q16.86 7.91 15.94 7.91L8.06 7.91Q7.14 7.91 7.75 7.22Z'/><path d='M12.61 20.78Q12 21.47 11.39 20.78L7.75 16.78Q7.14 16.09 8.06 16.09L15.94 16.09Q16.86 16.09 16.25 16.78Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.39 3.22Q12 2.53 12.61 3.22L16.25 7.22Q16.86 7.91 15.94 7.91L8.06 7.91Q7.14 7.91 7.75 7.22Z'/><path d='M12.61 20.78Q12 21.47 11.39 20.78L7.75 16.78Q7.14 16.09 8.06 16.09L15.94 16.09Q16.86 16.09 16.25 16.78Z'/><path d='M12 7.91V16.09'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.43 3.82Q12 3.18 12.57 3.82L15.96 7.55Q16.53 8.19 15.67 8.19L8.33 8.19Q7.47 8.19 8.04 7.55Z'/><path d='M12.57 20.18Q12 20.82 11.43 20.18L8.04 16.45Q7.47 15.81 8.33 15.81L15.67 15.81Q16.53 15.81 15.96 16.45Z'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.19V15.81' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
