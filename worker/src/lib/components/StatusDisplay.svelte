<script lang="ts">
    import type {Status} from "@/lib/status";
    import AccountLink from "./AccountLink.svelte";
    import StatusDisplayContent from "./StatusDisplayContent.svelte";
    import StatusDisplayMetadata from "./StatusDisplayMetadata.svelte";
    import StatusRepostAttribution from "./StatusRepostAttribution.svelte";

    let {
        status,
        includeStatusJson = false,
    }: {
        status: Status;
        includeStatusJson?: boolean;
    } = $props();
    let repost = $derived(status.repost);
    // Reposts keep the sharing event's metadata alongside the original author/content.
    let contentStatus = $derived(repost?.status ?? status);

    const avatarCellStyle = "width:48px;padding:0 .75em 0 0;display:table-cell";
</script>

<div style="overflow-wrap:anywhere">
    <!--
        NNW removes article stylesheets, so feed layout styles must stay inline.
        Use divs for the header table: NNW adds borders and padding to real tables.
    -->
    <div style="display:table;border-collapse:collapse;width:100%;table-layout:fixed">
        {#if repost}
            <div style="display:table-row">
                <!-- Match the avatar cell below so attribution starts at the author text. -->
                <div style={avatarCellStyle}></div>
                <div style="display:table-cell;padding-bottom:.5em">
                    <StatusRepostAttribution {repost} />
                </div>
            </div>
        {/if}
        <div style="display:table-row">
            <div
                style="{avatarCellStyle};vertical-align:middle">
                <a href={contentStatus.author.url} rel="external" style="display:block">
                    <img
                        src={contentStatus.author.avatarUrl}
                        width="48"
                        height="48"
                        style="display:block;border-radius:4px"
                        alt=""
                        class="nnw-nozoom" />
                </a>
            </div>
            <div style="display:table-cell;vertical-align:middle">
                <!-- Narrow headers wrap metadata below the author instead of crowding links. -->
                <div style="display:flex;flex-wrap:wrap;align-items:flex-start;column-gap:.75em;row-gap:.35em">
                    <!--
                        NNW's font stripping also clears line-height. 1lh measures the reader's
                        inherited line box; margins trim its leading to a compact 1.15em.
                    -->
                    <div style="flex:1 1 7em;min-width:0;margin:calc((1.15em - 1lh)/2) 0">
                        <AccountLink account={contentStatus.author} />
                    </div>
                    <StatusDisplayMetadata {status} />
                </div>
            </div>
        </div>
    </div>
    <div style="margin-top:.75em">
        {#if contentStatus.spoilerText}
            <details>
                <summary style="cursor:pointer">{contentStatus.spoilerText}</summary>
                <StatusDisplayContent status={contentStatus} />
            </details>
        {:else}
            <StatusDisplayContent status={contentStatus} />
        {/if}
    </div>
</div>
{#if includeStatusJson}
    <pre>{JSON.stringify(status.debugJson ?? status, null, 2)}</pre>
{/if}
