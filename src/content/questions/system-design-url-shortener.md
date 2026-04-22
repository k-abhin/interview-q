---
title: Design a URL shortener (bit.ly)
category: System Design
type: technical
difficulty: hard
tags: [distributed-systems, databases, caching]
---

## Requirements to clarify

- Scale: 100M new URLs/month? 10B reads/month? Ratio of reads to writes (usually ~100:1).
- Short URL format: length, alphabet, custom aliases?
- Analytics? Expiration? Auth?
- Latency SLA — redirect should be <100ms P99.

## Core pieces

1. **ID generation** — options:
   - Auto-increment + base62 encode (simple, but exposes sequence)
   - Random base62 with DB collision check (wastes writes)
   - Pre-generated key pool served by a key service (best — batched generation, no contention on hot path)
2. **Storage** — key → long URL mapping. DynamoDB / Cassandra / Postgres with a KV shape works. Very high read QPS means you'll cache heavily.
3. **Cache** — Redis in front of the DB. Cache hit ratio for redirects is typically 95%+ because the distribution is heavy-tailed.
4. **Redirect service** — stateless, horizontally scaled behind a load balancer. Look up cache → DB → 301/302.

## Tradeoffs worth discussing

- **301 vs 302**: 301 caches in the browser, reducing server load but losing per-click analytics. Most services use 302.
- **Analytics write path**: don't block the redirect. Fire-and-forget to Kafka/Kinesis, aggregate async.
- **Deletion / expiration**: TTL in cache is easy; cleaning the DB needs a background job.
