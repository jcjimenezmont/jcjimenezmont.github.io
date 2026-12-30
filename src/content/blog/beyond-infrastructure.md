---
title: "Beyond Infrastructure: What I Learned Building My First Complete Product as an SRE"
slug: beyond-infrastructure
summary: Building my first complete software product challenged my infrastructure-first mindset and taught me valuable lessons about product discovery, engineering trade-offs, prioritization and reliability.
publishedAt: "2026-12-30"
featured: true
draft: false
tags:
  - SRE
  - Product Engineering
  - CI/CD
  - Spec-driven Development
---

Since 2020, my professional experience has largely revolved around infrastructure, automation and reliability.

Kubernetes, infrastructure as code, continuous delivery and observability have shaped the way I approach engineering. Much of my work has focused on making systems more reliable, scalable and easier to operate.

Building [ClearWallet](/projects/clearwallet/), a personal finance application that I use myself, challenged that perspective in ways I had not anticipated.

For the first time, I was responsible not only for how a system should operate, but also for what it should do, why it should exist and what value it could provide.

## The surprisingly low barrier to building a product

One of my biggest surprises was discovering how accessible the development of a complete software product has become.

Despite my professional background in cloud infrastructure, I was unaware of how many platforms offer free tiers covering essential capabilities such as application hosting, databases and email delivery.

These services come with limitations, of course, but they can be more than sufficient for developing and validating an initial proof of concept.

Discovering this ecosystem was genuinely exciting.

It meant that I could experiment with different ideas, develop functionality and explore architectural decisions without having to make a significant upfront investment in infrastructure.

Coming from environments where infrastructure often involves considerable operational complexity, this was particularly refreshing.

It also made me reconsider what infrastructure should represent during the early stages of product development.

At this stage, infrastructure should enable experimentation rather than become a project in itself.

## Why CI/CD was not my first priority

Perhaps the most surprising decision, considering my professional background, is that ClearWallet does not yet have a dedicated end-to-end CI/CD pipeline for building and deploying the application.

If someone had asked me before starting the project what I would prioritize, continuous integration and continuous delivery would probably have been among my first answers.

Yet I deliberately postponed that work.

Not because automation is unimportant, but because I had not reached a point where automating the entire delivery process would provide more value than improving the product itself.

Instead, I prioritized developing functionality that could make the application more useful and attractive.

This experience reinforced something that is easy to overlook when working primarily in infrastructure:

**An engineering practice can be valuable without being the highest priority at every stage of a product's lifecycle.**

There will be a time when investing in delivery automation makes sense. As the application evolves, deployment frequency, operational requirements and maintenance costs may justify that investment.

For now, the decision is about prioritization rather than abandoning engineering principles.

Knowing how to implement something does not necessarily mean it is the right time to implement it.

## Thinking beyond my own needs

ClearWallet started as an application intended to solve a personal problem.

However, as I continued developing it, I began asking myself a different question whenever I considered a new feature:

What value would this provide beyond my own personal interest?

Being both the developer and the user of an application is convenient, but it can also introduce bias. It is easy to assume that something useful to me will automatically be useful to someone else.

To broaden that perspective, I started exploring other personal finance applications, looking at the functionality they offer and how they approach similar problems.

The objective was not to reproduce existing products. It was to understand the different ways in which they deliver value and use that understanding to inform my own decisions.

This introduced a dimension of engineering that I had not previously explored to the same extent: product discovery.

Developing a feature requires technical effort. Deciding whether that feature deserves to exist requires a different kind of thinking.

Both decisions matter.

## Spec-driven development and AI-assisted engineering

Building ClearWallet has also given me the opportunity to explore spec-driven development using Codex and OpenSpec.

AI-assisted development changes how quickly ideas can be translated into code, but it does not remove the need to think carefully about what should be built.

If anything, the ability to implement functionality more quickly makes it even more important to question its purpose.

A specification provides a space to define expected behavior, identify constraints, evaluate alternatives and challenge assumptions before implementation begins.

For me, the most interesting aspect of working with these tools is not simply generating code faster. It is exploring how they can support a more structured engineering process, connecting product requirements with architectural decisions and implementation.

The responsibility for making those decisions remains with the engineer.

## Reliability through a product lens

My background as an SRE naturally influences the way I approach ClearWallet.

I still care about operational simplicity, automation, security, observability and designing systems that can handle failure.

What has changed is the context in which I evaluate those concerns.

A technically sophisticated application is not necessarily a useful one. Healthy infrastructure does not automatically translate into a good user experience.

Reliability matters because of what it enables users to accomplish.

Building a product has encouraged me to look beyond the individual components of a system and think more about the experience they collectively deliver.

It has also reinforced the importance of understanding user journeys, identifying what matters to the people using a service and connecting engineering decisions to those expectations.

## What I take back to my work as an SRE

ClearWallet remains a personal project and an ongoing learning experience.

It has already taught me several lessons that I consider valuable beyond the development of the application itself:

- Start with a problem rather than a technology.
- Take advantage of existing services when they reduce unnecessary complexity.
- Prioritize engineering work according to the actual needs of the product.
- Question the value of every new feature.
- Introduce automation when it addresses a meaningful need.
- Use specifications to make technical and product decisions more deliberate.

Perhaps the biggest lesson has been understanding that good engineering is not about applying every available best practice from day one.

It is about understanding the context, making informed trade-offs and recognizing which decisions create the most value at a particular moment.

My experience as an SRE has taught me how to build and operate reliable systems.

Building ClearWallet is teaching me how to build a product worth making reliable.
