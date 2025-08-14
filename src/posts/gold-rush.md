---
title: "What do the shovels of AGI look like in 2025?"
excerpt: "GPUs, Infra, data, human reviews and verifiable rewards... what are the tier-1 LLM providers betting their money on to reach AGI ?"
date: '2025-08-01'
published: true

categories:
  - ai
  - reinforcement-learning
  - synthetic-data
---

> "During a gold rush sell shovels"

The race to AGI has all the characteristics of a gold rush. 

Right, I'm not being contrarian here... 

A major difference with 19th century California though, is that Silicon Valley happened and **the race got (very) much more sophisticated.**

**GPUs, Infra, data, human reviews and verifiable rewards... what are the tier-1 LLM providers betting their money on to reach AGI ?** What do their shovels look like ?

That's what I'll try to answer but first, let's rewind a little bit. (if you're already familiar with the AI landscape developments over the past three years, feel free to skip ahead to section 4.)


## 1. CUDA + GPUs = The Shovels

*"During a gold rush sell shovels"* — you've heard this saying before, and **"Nvidia GPU chips"** is probably the first answer that comes to mind...
This remains true as of 2025 (and probably will be in 2030 too). NVIDIA's stock is up 30% YTD and shows no signs of stopping. Compute is the one thing needed at every stage of an LLM's lifetime, demand for both inference and training are rising and we are already in a compute-bound regime — meaning GPU availability is the primary bottleneck limiting AI progress & adoption today, not algorithms or data.

But are GPUs all we need? Of course not. Having the most powerful mining equipment is useless if you don't know where the gold is buried.

## 2. Data = Where to Dig

That's exactly where data comes into play.

what data ? where from ? 

Well... first, there is the web. The petabytes of text, images, and code avaiable online — was scraped and ingested to the very last bye by all our favorite non-legally compliant LLM providers for their pre-training phase. 
Then comes the premium stuff: meticulously curated datasets, expert-reviewed mathematical proofs, hand-crafted coding solutions, human-annotated Q&A pairs... and our tier-1 providers have been writing **BIG MONEY** for this gold.

Meta's recent $30B acquisition of Scale AI has not gone under the radar but the 9-year-old unicorn is just 
the tip of the iceberg. Companies like Mercor, Invisible, and Surge AI have all crossed into unicorn territory within the past year alone.

*"Human-in-the-loop data at scale."* That's how these companies brand themselves, and it's exactly what they do: they orchestrate armies of humans producing training data (picture math PhD students crafting problem solutions, senior developers ranking code quality...), package the whole thing into nicely formatted JSON and sell these to LLM giants like OpenAI for their post-training* workflows.

## 3. The Problem = gold mines run out

To recap:
- We have the mining equipment (GPUs)
- We know where to dig (premium human-labeled data). 
  
So far so far so good right ? 

The typical LLM development cycle looks something like this:

> **Research new architectures** → **Secure compute clusters** → **Secure new datasets** → **Train** → **Deploy** → **Repeat**

Each iteration demanding more resources than the previous. As your model gets bigger and more capable, the next version will require even more GPUs and more training data to maintain the improvement trajectory.

> **gold mines run out** 

The problem we run into here is that **available & high quality labelled data is a finite set**... and it looks like we are running out of it. 

So what do we do ? 

We can make more, sure, but a model is like a student: it's only really learning if we feed it new knowledge, unseen questions, problems to which he does not know the answer. 

So when AI start outperforming 99% of math students at writing proofs and most developers at competitive coding, finding qualified experts to produce challenging (problem, solutions) become much more harder (and expensive).
- OPENAI math medal
- OPENAI code mdal

We were once the goldmine but we're becoming less qualified our own models at most things (hello Karl Marx & proletarianization).


## 4. The Solution = let AI figure out where the next goldmine is

So how do you find new gold when humans can no longer provide it?

> **Enter Reinforcement Learning**.

You're probably familiar with RLHF (Reinforcement Learning from Human Feedback). That's the technique that made ChatGPT actually useful instead of just a fancy autocomplete. But RLHF doesn't necessarily improve raw performance — it just makes models more aligned with human preferences. And it still depends on humans to provide the feedback...

> **Welcome to RLVR** (Reinforcement Learning from Verifiable Rewards). 

Instead of asking humans "is this math solution correct?", you can automatically verify mathematical proofs. Instead of asking developers "is this code good?", you can run automated tests, check for bugs, measure performance. The AI learns by trying millions of approaches and getting instant, objective feedback from verifiable systems.


With RLVR, AI becomes both the miner and the source of gold:

It can generate problems
It can gerenate verifiers
It runs on it, get feedback, start over.. 


## 5. Where is the proof ?


**well... look at coding and math:**

In the last 6 months Claude Sonnet 4 revolutionised programming, propulsing products like and Cursor & Lovable to become the fastest ARR growing companies ever. 
OpenAI got gold medal at the International Mathematical Olympiad and nearly beat the best coders in the world at competitive programming. 



The common factor: Reinforcement learning with verifiable rewards. 

Why does this work so well for math and coding?
- **Unambiguous problems and answers**: Software engineering is inherently verifiable, math proofs can be checked automatically
- **Rich feedback loops**: The AI can try millions of approaches and get instant, objective feedback


If you think this will take a lot of compute... you're right ! But the good news is that the big labs are currently spending about 100x more on the base model than RL, so we're not (yet) in a compute-bound regime for RL. At the current ratio, allocating 10% of the current base model budget to RL could mean a 10x improvement in performance.

Coincidentally (or not), OpenAI's o1 to o3 was reportedly due to a 10x compute multiplier on RL.


## 6. Now what ?

**The Next Frontier:**
RLVR works brilliantly for math (10K-100K tokens) and coding, but what about the **really hard stuff**?

- **Computer use**: Much harder to pose into feedback loops, requires multimodal data we don't have much of.
- **Open-ended tasks**: 1M-100M tokens per answer, much sparser rewards. 
- **Long-horizon reasoning**: Tasks that take days or weeks to complete. 

AI being able to continuously learn on *"RL being able to learn on ever harder tasks"* is the next scaling frontier.


Companies that are able to provide the tier-1 LLM providers with the enviroments and the data to train on open-ended tasks will be walking on a **gold mine**. 

Make no mistake, GPU are still the shovels but AI just need a last little push to find its way. **RLVR** is likely exactly that. 


## 7. Links ?


- **100s of M on base model & Only 1m on RL** -- https://www.youtube.com/watch?v=64lXQP6cs5M
- **o1 to o3 was a 10x compute multiplier** -- https://www.youtube.com/watch?v=64lXQP6cs5M
- **RL & IMO** -- https://x.com/polynoamial/status/1946478252496695523
- **RL being able to learn on ever harder tasks** -- https://www.interconnects.ai/p/what-comes-next-with-reinforcement
