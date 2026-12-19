<script lang="ts">
    import type {Snippet} from "svelte";
    import {USER_LINK_STYLE} from "@/lib/constants";
    import type {StatusAccount} from "@/lib/status";

    let {
        account,
        children,
    }: {
        account: StatusAccount;
        children?: Snippet;
    } = $props();
</script>

<b style="display:block">{account.displayName}</b>
<!--
    NNW strips font-size and line-height. Scale the whole username/metadata line
    together after WebKit's minimum font size; margins trim inherited leading.
-->
<div style="margin:calc(1.15em - 1lh) 0 0;transform:scale(.9);transform-origin:left center;opacity:.7">
    <a
        href={account.url}
        rel="external"
        style="{USER_LINK_STYLE};text-decoration:none"
        >@{account.displayUsername ?? account.username}</a
    >
    {@render children?.()}
</div>
