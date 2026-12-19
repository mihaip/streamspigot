<script lang="ts">
    import {USER_LINK_STYLE} from "@/lib/constants";
    import type {Status, StatusRepost} from "@/lib/status";

    let {repost, status}: {repost: StatusRepost; status: Status} = $props();

    const compactMargin = "margin:calc((1.15em - 1lh)/2) 0";
</script>

<!--
    The size attribute survives NNW's CSS font stripping. Trim each flex item's
    inherited leading so attribution stays compact even when it wraps.
    The outer status supplies the sharing event's time, not the original post's.
-->
<font
    size="-1"
    style="display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.3em;opacity:.7">
    <a
        href={repost.by.url}
        rel="external"
        style="{USER_LINK_STYLE};text-decoration:none;{compactMargin}"
        ><b>{repost.by.displayName}</b></a
    >
    <span style={compactMargin}>{repost.label}</span>
    <!-- This row is already small and subdued; do not apply the byline scaling twice. -->
    <span style="white-space:nowrap;{compactMargin}">
        <span aria-hidden="true" style="margin-right:.25em">·</span><a
            href={status.permalink}
            rel="external"
            style="{USER_LINK_STYLE};text-decoration:none">{status.createdAtLabel}</a
        >
    </span>
</font>
