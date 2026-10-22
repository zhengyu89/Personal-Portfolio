---
title: Building an inference platform on Kubernetes
summary: Why I'm building a small, understandable platform to learn how AI requests are routed, scaled, observed, and recovered.
date: 2026-10-20
category: Kubernetes
cover: /blog/inference-cover.svg
tags: [Kubernetes, LLM Serving, SRE]
---

Building an AI endpoint is only part of the work. The serving platform also needs request routing, deployment management, scaling behavior, and enough visibility to diagnose failures.

So I'm developing a small, understandable inference environment that demonstrates both Kubernetes administration and SRE thinking. This post describes the plan and what's in place so far — it's a work in progress, not a production system.

## Current scope

- An OpenAI-compatible simulated inference backend, with vLLM as the next serving direction.
- A frontend request sender for exercising the API.
- Kubernetes workload and service configuration.
- Gateway and inference-routing experiments.
- Helm/Kustomize and ArgoCD-based deployment patterns.
- GitHub Actions delivery workflow exploration.

## What I want it to demonstrate next

- Request logs and routing visualization.
- KEDA-driven scaling.
- Alerts and load testing.
- Availability, latency, time-to-first-token, throughput, and capacity views.
- Failure scenarios with documented recovery.

## Why this matters to me

The goal is to understand the full path from an AI request to an inference workload — and to make the platform's behavior observable and explainable. I'll share measurements here once they come from real runs.
