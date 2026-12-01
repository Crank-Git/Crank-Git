<img src="assets/banner.svg" alt="A terminal running dig for Crank's TXT record, which answers: conceptual thinker, not a developer by trade." width="100%">

I'm a security engineer based in Florida. I build with AI coding agents and test models locally. I used issue-flow to build Hydrascale and JA4+, two of my networking projects.

[**Portfolio & résumé**](https://crank-git.github.io/Crank-Git/) · How I build with coding agents, test local AI models, and write and tune Elastic detections at VigilAigent.

## Start here

- [**issue-flow**](https://github.com/Sniper7Kills-LLC/claude-plugins/tree/main/issue-flow)<br>I co-developed the original Claude Code plugin with Sniper7Kills. It turns a spec into issues and gives each coding agent its own Git worktree.
- [**issue-flow-codex**](https://github.com/Crank-Git/issue-flow-codex)<br>I ported that workflow to Codex CLI. A coordinating agent assigns issues to workers, tracks their pull requests, and checks CI before merging.
- [**Hydrascale**](https://github.com/Crank-Git/Hydrascale)<br>Runs multiple Tailscale tailnets at once on one Linux machine, with each in its own network namespace. ![Stars](https://img.shields.io/github/stars/Crank-Git/Hydrascale?style=flat&label=%E2%98%85&color=59636e&labelColor=59636e)
- [**Stratum**](https://github.com/stratum-hq/Stratum)<br>Drop-in multi-tenancy for Node.js, with tenant hierarchy, config inheritance, permissions, audit, and GDPR in one library. ![Stars](https://img.shields.io/github/stars/stratum-hq/Stratum?style=flat&label=%E2%98%85&color=59636e&labelColor=59636e)
- [**ja4plus-go**](https://github.com/Crank-Git/ja4plus-go)<br>Independent Go library and CLI for JA4+ network fingerprinting. ![Stars](https://img.shields.io/github/stars/Crank-Git/ja4plus-go?style=flat&label=%E2%98%85&color=59636e&labelColor=59636e)
- [**ja4plus**](https://github.com/Crank-Git/ja4plus)<br>The same idea in Python, as a library and CLI. ![Stars](https://img.shields.io/github/stars/Crank-Git/ja4plus?style=flat&label=%E2%98%85&color=59636e&labelColor=59636e)

## Things over port 53

DNS is often the last protocol a network lets out, so I keep seeing what fits through it.

```console
$ dig @127.0.0.1 -p 8053 +short TXT '2+3*4.calc.test'
"14"
```

| Project | What travels over DNS | Language |
|---|---|---|
| [**epochalypse**](https://github.com/Crank-Git/epochalypse) | Time capsules, dead man's switches, and countdowns, using DNSSEC and independent release agents | Go |
| [**mcport53**](https://github.com/Crank-Git/mcport53) | MCP tool calls, so an agent's tools work anywhere port 53 gets out | Go |
| [**wingman**](https://github.com/Crank-Git/wingman) | The WebRTC signaling handshake, then peers switch to a direct connection | Go |
| [**cachemoney**](https://github.com/Crank-Git/cachemoney) | Content-addressed git objects, packages, and blobs, with resolvers acting as the CDN | Go |
| [**llamaoverdns**](https://github.com/Crank-Git/llamaoverdns) | LLM answers in TXT records, with `dig` as the client | Python |
| [**dnscalc**](https://github.com/Crank-Git/dnscalc) | Math. The query is the expression, and the answer is the result | Go |
| [**qmux**](https://github.com/Crank-Git/qmux) | Whole application protocols, multiplexed over QCLASS, QTYPE, and QNAME | Go |
| [**entropy53**](https://github.com/Crank-Git/entropy53) | drand randomness rounds, which the client verifies with a BLS signature, so the gateway isn't trusted | Go |

## Other packets

| Project | What it does | Language |
|---|---|---|
| [**sourceknock**](https://github.com/Crank-Git/sourceknock) | Port knocking through source ports instead of destination ports, for stealth rather than authentication | C |
| [**icmpchat**](https://github.com/Crank-Git/icmpchat) | Terminal chat inside ICMP echo requests, with optional AES-256-GCM encryption | Go |

## Off-grid and everything else

- [**ATAK-Map-Downloader**](https://github.com/Crank-Git/ATAK-Map-Downloader): downloads map tiles from 52 built-in sources into MBTiles, OSMDroid, or GeoPackage files for ATAK, from a CLI or a web UI.
- [**MTFWBuilder**](https://github.com/Crank-Git/MTFWBuilder): a self-hosted web app that builds Meshtastic firmware with your config already in it.
- [**simpletetris**](https://github.com/Crank-Git/simpletetris) and [**simplebubblebobble**](https://github.com/Crank-Git/simplebubblebobble): ad-free games for iPhone Safari.
