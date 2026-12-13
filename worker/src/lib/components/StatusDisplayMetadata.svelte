<script lang="ts">
    import type {Status} from "@/lib/status";

    let {status}: {status: Status} = $props();
</script>

<!--
    NNW strips CSS font sizes and line-height, and its WebView enforces a 12px minimum.
    Transform scales the rendered text below that minimum; zoom is still clamped.
    Keep the original layout space and anchor the smaller text to the right edge.
    The 1lh margins trim inherited leading without relying on a line-height override.
-->
<small
    style="display:block;flex:0 1 auto;max-width:100%;text-align:right;margin:calc((1.15em - 1lh)/2) 0 calc((1.15em - 1lh)/2) auto;transform:scale(.85);transform-origin:top right;opacity:.7">
    <a
        href={status.permalink}
        rel="external"
        style="text-decoration:none">{status.createdAtLabel}</a
    >
    {#if status.applicationName}
        <span style="display:block;margin-top:calc(1.15em - 1lh)">from {status.applicationName}</span>
    {/if}
    {#if status.parentUrl}
        <a
            href={status.parentUrl}
            rel="external"
            style="display:block;margin-top:calc(1.15em - 1lh);text-decoration:none">in reply to</a
        >
    {/if}
</small>
