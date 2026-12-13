/// <reference types="@cloudflare/workers-types" />
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="../worker-configuration.d.ts" />

import type {MastoFeederSession} from "@/lib/masto-feeder/types";

declare global {
    namespace Cloudflare {
        interface Env {
            ATPROTO_OAUTH_PRIVATE_JWK?: string;
        }
    }
    namespace App {
        interface Locals {
            mastoFeederSession?: MastoFeederSession;
        }
    }
}

export {};
