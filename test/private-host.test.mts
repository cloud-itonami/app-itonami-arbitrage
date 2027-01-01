import assert from "node:assert/strict";
import { isIP } from "node:net";
import { test } from "node:test";
import { assertPublicDns, validateSourceUrl } from "../scripts/arb-observe.mts";
import { isPrivateOrLoopbackHost } from "../scripts/private-host.mts";
import hosts from "./fixtures/private-hosts.json" with { type: "json" };

/** The address the host itself is, when it is one. */
const literal = (host: string) => new URL(`https://${host}/`).hostname.replace(/^\[|\]$/g, "");
const resolvesTo = (address: string) => assertPublicDns("api.coinbase.com", async () => [{ address }]);
const reads = (host: string) => validateSourceUrl(`https://${host}/`, new Set([new URL(`https://${host}/`).hostname]));

for (const host of [...hosts.private, ...hosts.translated]) {
  test(`never goes to ${host}`, async () => {
    assert.equal(isPrivateOrLoopbackHost(host), true);
    assert.throws(() => reads(host), /REFUSE/);
    await assert.rejects(resolvesTo(literal(host)), /SSRF block/);
  });
}

for (const host of hosts.public) {
  test(`still goes to ${host}`, async () => {
    assert.equal(isPrivateOrLoopbackHost(host), false);
    // A source is named, never an address; a name may resolve to any public address.
    if (isIP(literal(host))) assert.deepEqual(await resolvesTo(literal(host)), [literal(host)]);
    else assert.equal(reads(host).hostname, host);
  });
}
