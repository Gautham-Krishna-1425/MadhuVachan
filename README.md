# MadhuVachan

**Giving the bee colony a voice — a digital twin concept prototype linking hive monitoring to forest restoration and farm pollination.**

Built for the **Multispecies Hackathon, Kochi 2026** · Tracks: Biodiversity · Human–Animal Coexistence

---

## The idea

Honey bee colonies are among the planet's most important pollinators, yet they are collapsing at an alarming rate. The early warning signs — queen loss, the onset of swarming, colony stress — are nearly invisible to the human eye. A colony can be in decline for days before a keeper opens the box and notices.

That invisibility reaches beyond the hive. Pollinators drive crop yields, and they drive the regeneration of flowering plants that let degraded forest land recover. When colonies fail unnoticed, farms lose productivity and ecological restoration slows.

**MadhuVachan** (*madhu* — honey, *vachan* — voice) is a monitoring concept that gives a managed bee colony a voice. It treats a bee "super-box" as a continuously observed unit whose condition is expressed in plain, human-readable form — connecting two challenges through a single pollinator-centred idea:

- **Forest restoration** — placed along degrading forest edges, monitored colonies strengthen the pollination of pioneer flowering plants that natural regeneration depends on, and signal when human intervention (such as managing a swarming event) is required.
- **Coexistence & farm yields** — placed near farmland, the same monitored colony supports crop pollination as a managed natural pollinator, and indicates the right time to harvest honey and the right time to step in.

A healthy, well-monitored colony is a shared asset for forests and farms alike, and MadhuVachan is the interface that makes its condition readable.

MadhuVachan is a first step toward the broader **ApiHive** vision — making bee-colony health visible and actionable.

---

## What this repository contains

This is an **interactive concept and visualization prototype** — a web experience that communicates how the MadhuVachan idea works and feels. It is built to make the concept tangible to communities, judges, and potential partners.

The prototype is a single-page experience with five connected views:

| View | What it shows |
|------|---------------|
| **Hive Twin** | An interactive 3D honeycomb scene with animated bees, representing the colony in the browser. |
| **Colony States** | Four states — Healthy, Queenless, Stress, Swarming — that can be switched to see how each condition is represented. |
| **Forest Coverage** | A conceptual map with ecological nodes, showing colony placement alongside forest health. |
| **Telemetry** | A designed dashboard of colony indicators — hive stability, pollination radius, ecosystem health and more. |
| **The Hive Speaks** | A voice interface expressing each colony state in plain, first-person language. |

> **Scope note:** In this prototype the four colony states are **user-selected** to illustrate the concept. The acoustic sensing layer, the colony-state classification model, and the backend data pipeline are described under *Road ahead* below — they are planned work and not part of this prototype.

---

## Tech stack

- **Frontend:** React 19, built with Vite
- **3D / visualization:** three.js with React Three Fiber — procedural honeycomb, animated bee meshes, particle fields
- **Styling:** Hand-written CSS; animated HTML canvas layers for ambient visuals
- **Fonts:** Inter and Playfair Display

---

## Running it locally

You'll need [Node.js](https://nodejs.org/) installed.

```bash
# install dependencies
npm install

# start the development server
npm run dev
```

Then open the URL Vite prints in the terminal (usually `http://localhost:5173/`).

To create a production build:

```bash
npm run build
```

The build output is generated in the `dist/` folder.

---

## Road ahead

The natural next stages turn this concept prototype into a working monitoring system:

- **Acoustic sensing** — add a low-cost microphone and microcontroller inside the super-box to capture hive sound continuously.
- **State classification** — train a model to recognise colony states from acoustic features, so states are detected rather than user-selected.
- **Live data pipeline** — connect real sensor readings to the twin and the telemetry dashboard.
- **Intervention alerts** — notify the keeper, farmer, or forest team at the moments that matter — swarming, queen loss, the right time to harvest.
- **Field deployment** — pilot monitored colonies at a degrading forest edge and on a working farm to measure real outcomes.
- **Multi-colony network** — scale from a single super-box to a network of colonies across a forest landscape or a cluster of farms.

---

## Acknowledgements

Created for the Multispecies Hackathon, Kochi 2026 — an event focused on technology that centres the needs and agency of non-human life.

---

*MadhuVachan — a concept and visualization prototype, and a first step toward the ApiHive vision. The bee colony is always communicating; this project is an attempt to help us listen.*
