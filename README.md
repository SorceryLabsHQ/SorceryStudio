<p align="center">
  <img src="public/assets/sorcery-studio.png" alt="Sorcery Studio" width="720" />
</p>

<h1 align="center">Sorcery Studio</h1>

<p align="center"><b>The agentic harness for computational biology — AI builds the pipeline, you own every parameter.</b></p>

<p align="center">
  Clone this repo and open any <code>.runbook</code> file in Sorcery Studio
  to run the pipeline — every tool and parameter is inspectable.
</p>

```bash
git clone https://github.com/SorceryLabsHQ/SorceryStudio.git
```

<p align="center">
  Then open a runbook in Sorcery Studio:
  <code>SorceryStudio/rna-seq/qc-only-triage-of-incoming-sequencing-data.runbook</code>
</p>

<p align="center">
  <a href="https://sorcery-labs.com"><b>Download Sorcery Studio</b></a>
</p>

## Contents

- **Domain folders** (`admet/`, `rna-seq/`, `docking/`, …) — 468 example
  `.runbook` workflows across 59 domains (bulk RNA-seq, ChIP-seq,
  single-cell, spatial, GWAS, docking, MD, metagenomics, pipelines, and
  more). See the domain index below.
- **Docs site** — the Next.js app in this repo powers the documentation
  site.

## Runbook domains

**468 runbooks across 59 domains.**

| Domain | Runbooks | Avg nodes | Example workflows |
|---|---|---|---|
| `admet` | 3 | 4 | `admet-profiling-of-a-hit-series`, `docking-hits-admet-triage` +1 more |
| `amr` | 3 | 4 | `amrfinder-rgi-dual-screen`, `amrfinder-scan-parse` +1 more |
| `annotation` | 4 | 3 | `bakta-annotate-gff-validate`, `bakta-mag-annotate-validate` +2 more |
| `assembly` | 10 | 5 | `as-m0602-flye-racon-polish-qc-busco`, `as-m0603-flye-meta-racon-qc-busco` +8 more |
| `cheminformatics` | 8 | 10 | `ch-m0071-scaffold-analysis-and-medchem-triage-of-hit-`, `ch-m0072-scaffold-analysis-and-medchem-triage-of-hit-` +6 more |
| `chipseq` | 6 | 10 | `chip-seq-replicate-qc-and-differential-bindi`, `cs-l01-peaks-frip-annotate` +4 more |
| `crispr` | 7 | 14 | `cr-m0761-crispr-screen-analysis-count-to-hit-calling`, `cr-m0762-crispr-screen-analysis-count-to-hit-calling` +5 more |
| `cross-chemistry` | 1 | 5 | `chemical-data-visualization-report` |
| `cross-drug-discovery` | 9 | 10 | `dd-l0850-target-to-hit-database-to-docking`, `dd-l0851-target-to-hit-database-to-docking` +7 more |
| `cross-genomics` | 3 | 6 | `de-genes-pathway-interpretation`, `peak-motif-target-regulatory-chain` +1 more |
| `cross-metagenomics` | 7 | 8 | `cmg-m0900-mag-assemble-annotate-resistome`, `cmg-m0901-mag-assemble-annotate-resistome` +5 more |
| `cross-structural` | 1 | 6 | `peptide-binder-design-validation-loop` |
| `cross-systems` | 2 | 6 | `disease-communities-hub-regulators`, `network-medicine-disease-modules` |
| `cytometry` | 11 | 8 | `cy-m0771-flow-cytometry-analysis-compensate-transform-gate`, `cy-m0772-flow-cytometry-analysis-compensate-transform-gate` +9 more |
| `database` | 18 | 4 | `chembl-search-get`, `disease-gene-association-lookup` +16 more |
| `de-novo-design` | 1 | 4 | `generative-de-novo-molecule-design` |
| `diffdock` | 4 | 6 | `dd-l01-dual-ligand-qc`, `pose-qc` +2 more |
| `docking` | 35 | 9 | `box-define`, `dk-l01-full-dock-report` +33 more |
| `drug-interactions` | 1 | 3 | `drug-drug-interaction-checking` |
| `enzyme-kinetics` | 3 | 2 | `inhibition-model-fit`, `michaelis-menten-fit` +1 more |
| `flux` | 10 | 5 | `13c-mfa-fit-intervals`, `carbon-source-knockout-fba` +8 more |
| `genomics-utils` | 7 | 5 | `bcftools-merge-bgzip-query`, `bcftools-view-bgzip-stats` +5 more |
| `grn` | 4 | 3 | `genie3-grn-modules`, `genie3-tf-target-singlecell` +2 more |
| `gwas` | 10 | 8 | `biobank-scale-association-with-mixed-models`, `fine-mapping-and-colocalization-of-a-gwas-lo` +8 more |
| `md-analysis` | 4 | 6 | `kinase-convergence-qc`, `kinase-interaction-stability` +2 more |
| `metagenomics` | 9 | 18 | `functional-profiling-of-metagenomes`, `mg-m0576-taxonomic-profiling-of-shotgun-metagenomes` +7 more |
| `methylation` | 1 | 20 | `bisulfite-sequencing-align-extract-call-dmrs` |
| `mirna` | 4 | 7 | `exosome-mirdeep2-novel-known`, `exosome-mirna-quantify-targets` +2 more |
| `network` | 12 | 4 | `coexpr-neighborhood-paths`, `coexpr-network-topology` +10 more |
| `pangenome` | 2 | 7 | `panaroo-pan-partition`, `roary-pan-partition` |
| `peptides` | 12 | 6 | `amp-dna-translate-motifs`, `amp-properties-motifs` +10 more |
| `phylogenetics` | 6 | 10 | `mafft-clipkit-iqtree`, `mafft-trimal-fasttree` +4 more |
| `pipeline-cancer-multiomics` | 2 | 25 | `cancer-l0980-tumor-genomic-transcriptomic-charact`, `cancer-l0981-tumor-genomic-transcriptomic-charact` |
| `pipeline-chipseq-full` | 2 | 22 | `chipse-l0994-complete-chip-seq-characterization-o`, `chipse-l0995-complete-chip-seq-characterization-o` |
| `pipeline-drug-campaign` | 3 | 16 | `drugca-l0982-full-hit-finding-campaign-target-cur`, `drugca-l0983-full-hit-finding-campaign-target-cur` +1 more |
| `pipeline-epigenetics-multi` | 3 | 26 | `epigen-l1005-multi-layer-epigenetic-regulatory-an`, `epigen-l1006-multi-layer-epigenetic-regulatory-an` +1 more |
| `pipeline-epitope-therapeutics` | 3 | 17 | `epitop-l0996-computational-peptide-therapeutic-de`, `epitop-l0997-computational-peptide-therapeutic-de` +1 more |
| `pipeline-gwas-full` | 3 | 21 | `gwasfu-l0991-complete-gwas-qc-to-fine-mapping-to-`, `gwasfu-l0992-complete-gwas-qc-to-fine-mapping-to-` +1 more |
| `pipeline-metagenome-full` | 3 | 22 | `metage-l0988-complete-metagenome-analysis-profili`, `metage-l0989-complete-metagenome-analysis-profili` +1 more |
| `pipeline-protein-engineering` | 2 | 20 | `protei-l1003-complete-de-novo-protein-design-and-`, `protei-l1004-complete-de-novo-protein-design-and-` |
| `pipeline-proteomics-full` | 3 | 9 | `proteo-l1011-complete-proteomics-biomarker-study`, `proteo-l1012-complete-proteomics-biomarker-study` +1 more |
| `pipeline-rare-disease` | 6 | 20 | `raredi-l0973-complete-rare-disease-diagnostic-pip`, `raredi-l0974-complete-rare-disease-diagnostic-pip` +4 more |
| `pipeline-spatial-multiomics` | 3 | 14 | `spatia-l0999-complete-spatial-multi-omic-tissue-a`, `spatia-l1000-complete-spatial-multi-omic-tissue-a` +1 more |
| `ppi-affinity` | 2 | 3 | `interface-design-dg-ranking`, `ppi-affinity-mutant-comparison` |
| `protein-design` | 6 | 10 | `il6-binder-design-qc`, `il6-ligandmpnn-derep-qc` +4 more |
| `proteomics` | 14 | 7 | `label-free-proteomics-import-normalize-diffe`, `proteomics-qc-only-assessment` +12 more |
| `qsar` | 11 | 7 | `qs-m0116-cdk2-qsar-train-predict`, `qs-m0117-solubility-qsar-train-predict` +9 more |
| `rdkit` | 49 | 4 | `compound-profile`, `conformer-chiral-fp` +47 more |
| `rdkit-docking` | 28 | 7 | `rdk-dk-l01-virtual-screen`, `rdk-dk-l02-sar-dock` +26 more |
| `riboseq` | 2 | 8 | `qc-noncanonical-orfs`, `yeast-stress-psite-orfs` |
| `rna-seq` | 32 | 53 | `qc-only-triage-of-incoming-sequencing-data`, `rs-m0241-full-bulk-rna-seq-differential-expression-pi` +30 more |
| `singlecell` | 6 | 6 | `qc-plot`, `rna-velocity-analysis-of-a-differentiating-s` +4 more |
| `smina` | 3 | 6 | `rescore-minimize-qc`, `rescore` +1 more |
| `spatial` | 8 | 6 | `sp-m0721-spatial-tissue-analysis-graph-autocorrelatio`, `sp-m0722-spatial-tissue-analysis-graph-autocorrelatio` +6 more |
| `splicing` | 8 | 8 | `knockout-dexseq-exon-usage`, `knockout-leafcutter-introns` +6 more |
| `statistics` | 8 | 2 | `closed-form-power-rnaseq`, `closed-form-power-two-sample` +6 more |
| `structure` | 21 | 5 | `boltz2-designed-protein-qc`, `boltz2-extract-confidence-plots` +19 more |
| `synthesis` | 4 | 6 | `intermediate-route-avoid-pd`, `kinase-inhibitor-retrosynthesis` +2 more |
| `wgs` | 15 | 15 | `trim-align-qc`, `wg-l01-annotate-variants` +13 more |


## Run a runbook

Runbooks are portable JSON pipelines (`"format": "sorcery-runbook"`).
Open one in Sorcery Studio, point `~/workspace/...` paths at your own
data, and run.

## Layout

```
<domain>/<name>.runbook
```

Each runbook is a JSON document describing a pipeline as typed nodes:
inputs, tool calls, and parameters.

## Paths

Runbooks reference workspace files via `~/workspace/...` and tool
environments via `~/envs/<env>/...` — placeholders, not literal paths.
Point them at your own data when running.

## License

This project is licensed under the [MIT License](LICENSE).

---

<sub>Sorcery Labs — hello@sorcery-labs.com</sub>
