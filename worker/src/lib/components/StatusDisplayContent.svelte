<script lang="ts">
    import type {Status} from "@/lib/status";
    import StatusDisplay from "./StatusDisplay.svelte";

    let {
        status,
    }: {
        status: Status;
    } = $props();
    let contentAsHtml = $derived(status.contentHtml);
    let card = $derived(status.card);
    let cardIframe = $derived(card?.iframe);
</script>

{@html contentAsHtml}
{#if status.threadPositionLabel}
    <!-- NetNewsWire strips background and font styles, but keeps shadows and transforms. -->
    <span
        style="display:inline-flex;align-items:center;vertical-align:middle;white-space:nowrap;height:1.4em;padding:0 .4em;border-radius:1em;box-shadow:inset 0 0 0 2em rgba(128,128,128,.24);opacity:.75;transform:scale(.8);transform-origin:left center"
        >{status.threadPositionLabel}</span
    >
{/if}

{#if status.poll}
    {@const poll = status.poll}
    <table
        border="1"
        cellspacing="0"
        cellpadding="2"
        style="border-collapse:collapse">
        <caption style="background:#00000011">
            Poll
            {#if poll.votesCount > 0}
                ({poll.votesCount} votes)
            {/if}
        </caption>
        <tbody>
            {#each poll.options as option (option.title)}
                {@const percent =
                    poll.votesCount > 0 && option.votesCount
                        ? (100.0 * option.votesCount) / poll.votesCount
                        : 0}
                <tr>
                    <td>{option.title}</td>
                    <td>{percent.toFixed(2)}%</td>
                </tr>
            {/each}
        </tbody>
    </table>
{/if}

{#each status.attachments as attachment (attachment.id)}
    <p>
        {#if attachment.type === "image"}
            <a href={attachment.url} rel="external"
                ><img
                    src={attachment.previewUrl ?? attachment.url}
                    alt={attachment.description}
                    class="nnw-nozoom"
                    style="border: 0" /></a>
        {:else if attachment.type === "video" || attachment.type === "gifv"}
            <!-- svelte-ignore a11y_media_has_caption -->
            <video
                src={attachment.url}
                poster={attachment.posterUrl}
                autoplay
                loop></video>
        {:else}
            <a href={attachment.url} rel="external" style="text-decoration:none"
                >{attachment.description}</a>
        {/if}
    </p>
{/each}

{#if cardIframe}
    <div style="margin-top:1em">
        <iframe
            src={cardIframe.url}
            title={cardIframe.title}
            width={cardIframe.width}
            height={cardIframe.height}
            frameborder="0"></iframe>
    </div>
{:else if card}
    <div style="margin-top:1em;border-radius:4px;border:solid 1px #ccc;">
        {#if card.imageUrl}
            <a href={card.url} rel="external" style="display:block"
                ><img
                    src={card.imageUrl}
                    alt={card.title}
                    class="nnw-nozoom"
                    style="display:block;border:0;width:100%;border-radius:4px" /></a>
        {/if}
        <div style="padding:.5em">
            <a href={card.url} rel="external" style="text-decoration:none"
                ><b>{card.title}</b></a
            >
            {#if card.description}<br />{card.description}{/if}
        </div>
    </div>
{/if}

{#if status.quote}
    <div
        style="margin-top:1em;border-left:solid 4px #999;padding-left:.5em;">
        <StatusDisplay status={status.quote} />
    </div>
{/if}
