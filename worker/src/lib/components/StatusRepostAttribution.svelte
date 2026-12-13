<script lang="ts">
    import {USER_LINK_STYLE} from "@/lib/constants";
    import type {StatusRepost} from "@/lib/status";

    let {repost}: {repost: StatusRepost} = $props();

    const compactMargin = "margin:calc((1.15em - 1lh)/2) 0";
</script>

<!--
    The size attribute survives NNW's CSS font stripping. Trim each flex item's
    inherited leading so attribution stays compact even when it wraps.
-->
<font
    size="-1"
    style="display:flex;flex-wrap:wrap;column-gap:.3em;opacity:.5">
    <b style={compactMargin}>{repost.by.displayName}</b>
    <a
        href={repost.by.url}
        rel="external"
        style="{USER_LINK_STYLE};text-decoration:none;{compactMargin}"
        >@{repost.by.username}</a
    >
    <span style={compactMargin}>↺ {repost.label}</span>
</font>
