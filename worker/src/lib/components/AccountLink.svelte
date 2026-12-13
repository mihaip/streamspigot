<script lang="ts">
    import {USER_LINK_STYLE} from "@/lib/constants";
    import type {StatusAccount} from "@/lib/status";

    let {account}: {account: StatusAccount} = $props();
</script>

<!-- NNW strips line-height; pull the handle up by the reader line box's extra leading. -->
<b style="display:block">{account.displayName}</b>
<a
    href={account.url}
    rel="external"
    style="{USER_LINK_STYLE};opacity:.7;text-decoration:none;display:block;margin-top:calc(1.15em - 1lh)"
    >@{account.username}</a
>
