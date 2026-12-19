<script lang="ts">
    import {USER_LINK_STYLE} from "@/lib/constants";
    import type {Status} from "@/lib/status";

    let {status}: {status: Status} = $props();
</script>

<!--
    Inherit the username's size; AccountLink scales and subdues the whole line.
    Keep metadata inline: NNW gives divs auto side margins, which spread flex items apart.
    Ordinary spaces allow wrapping between fields; each link stays with its separator.
-->
<span style={USER_LINK_STYLE}>
    &#32;
    <span style="white-space:nowrap">
        <span aria-hidden="true">·</span>&#32;<a
            href={status.permalink}
            rel="external"
            style="text-decoration:none">{status.createdAtLabel}</a
        >
    </span>
    {#if status.parentUrl}
        <span>&#32;<span style="white-space:nowrap">
                <span aria-hidden="true">·</span>&#32;<a
                    href={status.parentUrl}
                    rel="external"
                    style="text-decoration:none">in reply to</a
                >
            </span>
        </span>
    {/if}
    {#if status.applicationName}
        <span>&#32;<span aria-hidden="true">·</span> from {status.applicationName}</span>
    {/if}
</span>
