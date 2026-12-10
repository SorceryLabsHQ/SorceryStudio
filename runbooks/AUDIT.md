# Runbook Audit

Generated from `runbooks/` — 685 files, 60 domains, tiers flattened (`short`/`medium`/`long` removed).

## Verdicts

- **KEEP** — unique workflow; rename file + `name` field to the slug (drop the `xx-sNNNN-` id prefix)
- **KEEP ★** — winner of a duplicate-variant group (variants differ only in embedded params/code)
- **REMOVE — dup** — near-identical variant of a kept runbook
- **REMOVE — empty** — runbook has zero nodes
- **REMOVE — scratch** — scratch/harvest artifact, not a workflow
- **REVIEW / REVIEW ★** — kept candidate but uses external `custom:node_*` refs with no inline code; depends on a node package being installed

**Totals:** 467 keep · 215 remove-dup · 2 remove-other · 1 review → ~468 survive of 685.

## _root (1 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `_scratch-pack-harvest.runbook` | `_scratch-pack-harvest.runbook` | 180 | 178 | REMOVE — scratch | scratch artifact |

## admet (6 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `admet/ad-s0127-lead-admet-profile-flag.runbook` | `lead-admet-profile-flag.runbook` | 4 | 3 | KEEP |  |
| `admet/ad-s0128-docking-hits-admet-triage.runbook` | `docking-hits-admet-triage.runbook` | 4 | 3 | KEEP |  |
| `admet/ad-s0129-admet-profiling-of-a-hit-series.runbook` | `admet-profiling-of-a-hit-series.runbook` | 5 | 4 | REMOVE — dup | variant of admet-profiling-of-a-hit-series.runbook |
| `admet/ad-s0130-admet-profiling-of-a-hit-series.runbook` | `admet-profiling-of-a-hit-series.runbook` | 5 | 4 | KEEP ★ | best of 4 variants |
| `admet/ad-s0131-admet-profiling-of-a-hit-series.runbook` | `admet-profiling-of-a-hit-series.runbook` | 5 | 4 | REMOVE — dup | variant of admet-profiling-of-a-hit-series.runbook |
| `admet/ad-s0132-admet-profiling-of-a-hit-series.runbook` | `admet-profiling-of-a-hit-series.runbook` | 5 | 4 | REMOVE — dup | variant of admet-profiling-of-a-hit-series.runbook |

## amr (6 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `amr/am-s0608-amrfinder-scan-parse.runbook` | `amrfinder-scan-parse.runbook` | 3 | 2 | KEEP ★ | best of 2 variants |
| `amr/am-s0609-amrfinder-scan-parse.runbook` | `amrfinder-scan-parse.runbook` | 3 | 2 | REMOVE — dup | variant of amrfinder-scan-parse.runbook |
| `amr/am-s0610-rgi-card-scan-parse.runbook` | `rgi-card-scan-parse.runbook` | 4 | 2 | KEEP ★ | best of 2 variants |
| `amr/am-s0611-rgi-card-scan-parse.runbook` | `rgi-card-scan-parse.runbook` | 4 | 2 | REMOVE — dup | variant of rgi-card-scan-parse.runbook |
| `amr/am-s0612-amrfinder-rgi-dual-screen.runbook` | `amrfinder-rgi-dual-screen.runbook` | 6 | 4 | KEEP ★ | best of 2 variants |
| `amr/am-s0613-amrfinder-rgi-dual-screen.runbook` | `amrfinder-rgi-dual-screen.runbook` | 6 | 4 | REMOVE — dup | variant of amrfinder-rgi-dual-screen.runbook |

## annotation (4 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `annotation/an-s0604-bakta-annotate-gff-validate.runbook` | `bakta-annotate-gff-validate.runbook` | 3 | 2 | KEEP |  |
| `annotation/an-s0605-bakta-mag-annotate-validate.runbook` | `bakta-mag-annotate-validate.runbook` | 3 | 2 | KEEP |  |
| `annotation/an-s0606-prokka-annotate-gff-validate.runbook` | `prokka-annotate-gff-validate.runbook` | 3 | 2 | KEEP |  |
| `annotation/an-s0607-prokka-mag-annotate-validate.runbook` | `prokka-mag-annotate-validate.runbook` | 3 | 2 | KEEP |  |

## assembly (10 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `assembly/as-m0602-flye-racon-polish-qc-busco.runbook` | `as-m0602-flye-racon-polish-qc-busco.runbook` | 6 | 5 | KEEP |  |
| `assembly/as-m0603-flye-meta-racon-qc-busco.runbook` | `as-m0603-flye-meta-racon-qc-busco.runbook` | 6 | 5 | KEEP |  |
| `assembly/as-s0594-spades-isolate-assembly-qc.runbook` | `spades-isolate-assembly-qc.runbook` | 5 | 2 | KEEP |  |
| `assembly/as-s0595-spades-assembly-qc-noref.runbook` | `spades-assembly-qc-noref.runbook` | 4 | 2 | KEEP |  |
| `assembly/as-s0596-megahit-metagenome-assembly-qc.runbook` | `megahit-metagenome-assembly-qc.runbook` | 3 | 2 | KEEP |  |
| `assembly/as-s0597-megahit-disease-sample-assembly-qc.runbook` | `megahit-disease-sample-assembly-qc.runbook` | 3 | 2 | KEEP |  |
| `assembly/as-s0598-spades-pilon-polish-qc.runbook` | `spades-pilon-polish-qc.runbook` | 7 | 4 | KEEP |  |
| `assembly/as-s0599-spades-kmer-pilon-polish-qc.runbook` | `spades-kmer-pilon-polish-qc.runbook` | 6 | 4 | KEEP |  |
| `assembly/as-s0600-flye-longread-assembly-validation.runbook` | `flye-longread-assembly-validation.runbook` | 4 | 3 | KEEP |  |
| `assembly/as-s0601-flye-metagenome-longread-validation.runbook` | `flye-metagenome-longread-validation.runbook` | 4 | 3 | KEEP |  |

## cheminformatics (21 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `cheminformatics/ch-m0071-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `ch-m0071-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 10 | 5 | KEEP |  |
| `cheminformatics/ch-m0072-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `ch-m0072-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 10 | 5 | KEEP |  |
| `cheminformatics/ch-m0073-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `ch-m0073-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 10 | 5 | KEEP |  |
| `cheminformatics/ch-m0074-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `ch-m0074-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 10 | 5 | KEEP |  |
| `cheminformatics/ch-m0075-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `ch-m0075-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 10 | 5 | KEEP |  |
| `cheminformatics/ch-m0076-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `ch-m0076-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 10 | 5 | KEEP |  |
| `cheminformatics/ch-m0077-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `ch-m0077-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 10 | 5 | KEEP |  |
| `cheminformatics/ch-s0057-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0058-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0059-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0060-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0061-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0062-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0063-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0064-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | KEEP ★ | best of 14 variants |
| `cheminformatics/ch-s0065-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0066-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0067-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0068-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0069-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |
| `cheminformatics/ch-s0070-scaffold-analysis-and-medchem-triage-of-hit-.runbook` | `scaffold-analysis-and-medchem-triage-of-hit-.runbook` | 8 | 4 | REMOVE — dup | variant of scaffold-analysis-and-medchem-triage-of-hit-.runbook |

## chipseq (18 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `chipseq/cs-l01-peaks-frip-annotate.runbook` | `cs-l01-peaks-frip-annotate.runbook` | 18 | 9 | KEEP |  |
| `chipseq/cs-m01-dedup-track.runbook` | `cs-m01-dedup-track.runbook` | 10 | 4 | KEEP |  |
| `chipseq/cs-s01-trim-align-qc.runbook` | `trim-align-qc.runbook` | 7 | 3 | KEEP |  |
| `chipseq/cs-s0465-chip-seq-replicate-qc-and-differential-bindi.runbook` | `chip-seq-replicate-qc-and-differential-bindi.runbook` | 13 | 6 | KEEP ★ | best of 5 variants |
| `chipseq/cs-s0466-chip-seq-replicate-qc-and-differential-bindi.runbook` | `chip-seq-replicate-qc-and-differential-bindi.runbook` | 13 | 6 | REMOVE — dup | variant of chip-seq-replicate-qc-and-differential-bindi.runbook |
| `chipseq/cs-s0467-chip-seq-replicate-qc-and-differential-bindi.runbook` | `chip-seq-replicate-qc-and-differential-bindi.runbook` | 13 | 6 | REMOVE — dup | variant of chip-seq-replicate-qc-and-differential-bindi.runbook |
| `chipseq/cs-s0468-chip-seq-replicate-qc-and-differential-bindi.runbook` | `chip-seq-replicate-qc-and-differential-bindi.runbook` | 13 | 6 | REMOVE — dup | variant of chip-seq-replicate-qc-and-differential-bindi.runbook |
| `chipseq/cs-s0469-chip-seq-replicate-qc-and-differential-bindi.runbook` | `chip-seq-replicate-qc-and-differential-bindi.runbook` | 13 | 6 | REMOVE — dup | variant of chip-seq-replicate-qc-and-differential-bindi.runbook |
| `chipseq/cs-s0470-homer-motif-enrichment-on-peak-sets.runbook` | `homer-motif-enrichment-on-peak-sets.runbook` | 6 | 0 | REMOVE — dup | variant of homer-motif-enrichment-on-peak-sets.runbook |
| `chipseq/cs-s0471-homer-motif-enrichment-on-peak-sets.runbook` | `homer-motif-enrichment-on-peak-sets.runbook` | 6 | 0 | REMOVE — dup | variant of homer-motif-enrichment-on-peak-sets.runbook |
| `chipseq/cs-s0472-homer-motif-enrichment-on-peak-sets.runbook` | `homer-motif-enrichment-on-peak-sets.runbook` | 6 | 0 | REVIEW ★ | best of 4 variants, but no inline code |
| `chipseq/cs-s0473-homer-motif-enrichment-on-peak-sets.runbook` | `homer-motif-enrichment-on-peak-sets.runbook` | 6 | 0 | REMOVE — dup | variant of homer-motif-enrichment-on-peak-sets.runbook |
| `chipseq/cs-s0474-signal-comparison-and-visualization-across-r.runbook` | `signal-comparison-and-visualization-across-r.runbook` | 6 | 1 | REMOVE — dup | variant of signal-comparison-and-visualization-across-r.runbook |
| `chipseq/cs-s0475-signal-comparison-and-visualization-across-r.runbook` | `signal-comparison-and-visualization-across-r.runbook` | 8 | 2 | KEEP ★ | best of 6 variants |
| `chipseq/cs-s0476-signal-comparison-and-visualization-across-r.runbook` | `signal-comparison-and-visualization-across-r.runbook` | 6 | 1 | REMOVE — dup | variant of signal-comparison-and-visualization-across-r.runbook |
| `chipseq/cs-s0477-signal-comparison-and-visualization-across-r.runbook` | `signal-comparison-and-visualization-across-r.runbook` | 6 | 1 | REMOVE — dup | variant of signal-comparison-and-visualization-across-r.runbook |
| `chipseq/cs-s0478-signal-comparison-and-visualization-across-r.runbook` | `signal-comparison-and-visualization-across-r.runbook` | 6 | 0 | REMOVE — dup | variant of signal-comparison-and-visualization-across-r.runbook |
| `chipseq/cs-s0479-signal-comparison-and-visualization-across-r.runbook` | `signal-comparison-and-visualization-across-r.runbook` | 7 | 1 | REMOVE — dup | variant of signal-comparison-and-visualization-across-r.runbook |

## crispr (20 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `crispr/cr-m0761-crispr-screen-analysis-count-to-hit-calling.runbook` | `cr-m0761-crispr-screen-analysis-count-to-hit-calling.runbook` | 15 | 9 | KEEP |  |
| `crispr/cr-m0762-crispr-screen-analysis-count-to-hit-calling.runbook` | `cr-m0762-crispr-screen-analysis-count-to-hit-calling.runbook` | 15 | 9 | KEEP |  |
| `crispr/cr-m0763-crispr-screen-analysis-count-to-hit-calling.runbook` | `cr-m0763-crispr-screen-analysis-count-to-hit-calling.runbook` | 15 | 9 | KEEP |  |
| `crispr/cr-m0764-crispr-screen-analysis-count-to-hit-calling.runbook` | `cr-m0764-crispr-screen-analysis-count-to-hit-calling.runbook` | 15 | 9 | KEEP |  |
| `crispr/cr-m0765-crispr-screen-analysis-count-to-hit-calling.runbook` | `cr-m0765-crispr-screen-analysis-count-to-hit-calling.runbook` | 15 | 9 | KEEP |  |
| `crispr/cr-s0751-crispr-screen-analysis-count-to-hit-calling.runbook` | `crispr-screen-analysis-count-to-hit-calling.runbook` | 14 | 8 | KEEP ★ | best of 10 variants |
| `crispr/cr-s0752-crispr-screen-analysis-count-to-hit-calling.runbook` | `crispr-screen-analysis-count-to-hit-calling.runbook` | 14 | 8 | REMOVE — dup | variant of crispr-screen-analysis-count-to-hit-calling.runbook |
| `crispr/cr-s0753-crispr-screen-analysis-count-to-hit-calling.runbook` | `crispr-screen-analysis-count-to-hit-calling.runbook` | 14 | 8 | REMOVE — dup | variant of crispr-screen-analysis-count-to-hit-calling.runbook |
| `crispr/cr-s0754-crispr-screen-analysis-count-to-hit-calling.runbook` | `crispr-screen-analysis-count-to-hit-calling.runbook` | 14 | 8 | REMOVE — dup | variant of crispr-screen-analysis-count-to-hit-calling.runbook |
| `crispr/cr-s0755-crispr-screen-analysis-count-to-hit-calling.runbook` | `crispr-screen-analysis-count-to-hit-calling.runbook` | 14 | 8 | REMOVE — dup | variant of crispr-screen-analysis-count-to-hit-calling.runbook |
| `crispr/cr-s0756-crispr-screen-analysis-count-to-hit-calling.runbook` | `crispr-screen-analysis-count-to-hit-calling.runbook` | 13 | 7 | REMOVE — dup | variant of crispr-screen-analysis-count-to-hit-calling.runbook |
| `crispr/cr-s0757-crispr-screen-analysis-count-to-hit-calling.runbook` | `crispr-screen-analysis-count-to-hit-calling.runbook` | 13 | 7 | REMOVE — dup | variant of crispr-screen-analysis-count-to-hit-calling.runbook |
| `crispr/cr-s0758-crispr-screen-analysis-count-to-hit-calling.runbook` | `crispr-screen-analysis-count-to-hit-calling.runbook` | 13 | 7 | REMOVE — dup | variant of crispr-screen-analysis-count-to-hit-calling.runbook |
| `crispr/cr-s0759-crispr-screen-analysis-count-to-hit-calling.runbook` | `crispr-screen-analysis-count-to-hit-calling.runbook` | 13 | 7 | REMOVE — dup | variant of crispr-screen-analysis-count-to-hit-calling.runbook |
| `crispr/cr-s0760-crispr-screen-analysis-count-to-hit-calling.runbook` | `crispr-screen-analysis-count-to-hit-calling.runbook` | 13 | 7 | REMOVE — dup | variant of crispr-screen-analysis-count-to-hit-calling.runbook |
| `crispr/cr-s0766-guide-rna-off-target-assessment.runbook` | `guide-rna-off-target-assessment.runbook` | 6 | 3 | KEEP ★ | best of 5 variants |
| `crispr/cr-s0767-guide-rna-off-target-assessment.runbook` | `guide-rna-off-target-assessment.runbook` | 6 | 3 | REMOVE — dup | variant of guide-rna-off-target-assessment.runbook |
| `crispr/cr-s0768-guide-rna-off-target-assessment.runbook` | `guide-rna-off-target-assessment.runbook` | 6 | 3 | REMOVE — dup | variant of guide-rna-off-target-assessment.runbook |
| `crispr/cr-s0769-guide-rna-off-target-assessment.runbook` | `guide-rna-off-target-assessment.runbook` | 6 | 3 | REMOVE — dup | variant of guide-rna-off-target-assessment.runbook |
| `crispr/cr-s0770-guide-rna-off-target-assessment.runbook` | `guide-rna-off-target-assessment.runbook` | 6 | 3 | REMOVE — dup | variant of guide-rna-off-target-assessment.runbook |

## cross-chemistry (2 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `cross-chemistry/ch-s0888-chemical-data-visualization-report.runbook` | `chemical-data-visualization-report.runbook` | 5 | 4 | REMOVE — dup | variant of chemical-data-visualization-report.runbook |
| `cross-chemistry/ch-s0889-chemical-data-visualization-report.runbook` | `chemical-data-visualization-report.runbook` | 5 | 4 | KEEP ★ | best of 2 variants |

## cross-drug-discovery (12 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `cross-drug-discovery/dd-l0850-target-to-hit-database-to-docking.runbook` | `dd-l0850-target-to-hit-database-to-docking.runbook` | 12 | 10 | KEEP |  |
| `cross-drug-discovery/dd-l0851-target-to-hit-database-to-docking.runbook` | `dd-l0851-target-to-hit-database-to-docking.runbook` | 12 | 10 | KEEP |  |
| `cross-drug-discovery/dd-l0854-complete-virtual-screening-cascade.runbook` | `dd-l0854-complete-virtual-screening-cascade.runbook` | 11 | 9 | KEEP |  |
| `cross-drug-discovery/dd-l0855-complete-virtual-screening-cascade.runbook` | `dd-l0855-complete-virtual-screening-cascade.runbook` | 11 | 9 | KEEP |  |
| `cross-drug-discovery/dd-m0848-target-to-hit-database-to-docking.runbook` | `dd-m0848-target-to-hit-database-to-docking.runbook` | 10 | 8 | KEEP |  |
| `cross-drug-discovery/dd-m0849-target-to-hit-database-to-docking.runbook` | `dd-m0849-target-to-hit-database-to-docking.runbook` | 10 | 8 | KEEP |  |
| `cross-drug-discovery/dd-m0852-literature-compound-procurement-to-profile.runbook` | `dd-m0852-literature-compound-procurement-to-profile.runbook` | 8 | 7 | KEEP |  |
| `cross-drug-discovery/dd-m0853-literature-compound-procurement-to-profile.runbook` | `dd-m0853-literature-compound-procurement-to-profile.runbook` | 8 | 7 | KEEP |  |
| `cross-drug-discovery/dd-s0870-evidence-gathering-target-validation-report.runbook` | `evidence-gathering-target-validation-report.runbook` | 6 | 4 | REMOVE — dup | variant of evidence-gathering-target-validation-report.runbook |
| `cross-drug-discovery/dd-s0871-evidence-gathering-target-validation-report.runbook` | `evidence-gathering-target-validation-report.runbook` | 6 | 4 | REMOVE — dup | variant of evidence-gathering-target-validation-report.runbook |
| `cross-drug-discovery/dd-s0872-evidence-gathering-target-validation-report.runbook` | `evidence-gathering-target-validation-report.runbook` | 6 | 4 | KEEP ★ | best of 4 variants |
| `cross-drug-discovery/dd-s0873-evidence-gathering-target-validation-report.runbook` | `evidence-gathering-target-validation-report.runbook` | 6 | 4 | REMOVE — dup | variant of evidence-gathering-target-validation-report.runbook |

## cross-genomics (8 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `cross-genomics/cgen-s0856-de-genes-pathway-interpretation.runbook` | `de-genes-pathway-interpretation.runbook` | 6 | 4 | REMOVE — dup | variant of de-genes-pathway-interpretation.runbook |
| `cross-genomics/cgen-s0857-de-genes-pathway-interpretation.runbook` | `de-genes-pathway-interpretation.runbook` | 6 | 4 | REMOVE — dup | variant of de-genes-pathway-interpretation.runbook |
| `cross-genomics/cgen-s0858-de-genes-pathway-interpretation.runbook` | `de-genes-pathway-interpretation.runbook` | 7 | 4 | KEEP ★ | best of 4 variants |
| `cross-genomics/cgen-s0859-de-genes-pathway-interpretation.runbook` | `de-genes-pathway-interpretation.runbook` | 5 | 3 | REMOVE — dup | variant of de-genes-pathway-interpretation.runbook |
| `cross-genomics/cgen-s0860-variant-clinical-interpretation.runbook` | `variant-clinical-interpretation.runbook` | 6 | 4 | KEEP ★ | best of 2 variants |
| `cross-genomics/cgen-s0861-variant-clinical-interpretation.runbook` | `variant-clinical-interpretation.runbook` | 6 | 4 | REMOVE — dup | variant of variant-clinical-interpretation.runbook |
| `cross-genomics/cgen-s0882-peak-motif-target-regulatory-chain.runbook` | `peak-motif-target-regulatory-chain.runbook` | 6 | 4 | REMOVE — dup | variant of peak-motif-target-regulatory-chain.runbook |
| `cross-genomics/cgen-s0883-peak-motif-target-regulatory-chain.runbook` | `peak-motif-target-regulatory-chain.runbook` | 6 | 4 | KEEP ★ | best of 2 variants |

## cross-metagenomics (7 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `cross-metagenomics/cmg-m0900-mag-assemble-annotate-resistome.runbook` | `cmg-m0900-mag-assemble-annotate-resistome.runbook` | 8 | 6 | KEEP |  |
| `cross-metagenomics/cmg-m0901-mag-assemble-annotate-resistome.runbook` | `cmg-m0901-mag-assemble-annotate-resistome.runbook` | 8 | 6 | KEEP |  |
| `cross-metagenomics/cmg-m0902-mag-assemble-annotate-resistome.runbook` | `cmg-m0902-mag-assemble-annotate-resistome.runbook` | 8 | 6 | KEEP |  |
| `cross-metagenomics/cmg-m0996-mag-assemble-annotate-resistome.runbook` | `cmg-m0996-mag-assemble-annotate-resistome.runbook` | 8 | 6 | KEEP |  |
| `cross-metagenomics/cmg-m0997-mag-assemble-annotate-resistome.runbook` | `cmg-m0997-mag-assemble-annotate-resistome.runbook` | 8 | 6 | KEEP |  |
| `cross-metagenomics/cmg-m0998-mag-assemble-annotate-resistome.runbook` | `cmg-m0998-mag-assemble-annotate-resistome.runbook` | 8 | 6 | KEEP |  |
| `cross-metagenomics/cmg-m0999-mag-assemble-annotate-resistome.runbook` | `cmg-m0999-mag-assemble-annotate-resistome.runbook` | 8 | 6 | KEEP |  |

## cross-structural (2 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `cross-structural/cst-s0894-peptide-binder-design-validation-loop.runbook` | `peptide-binder-design-validation-loop.runbook` | 6 | 4 | REMOVE — dup | variant of peptide-binder-design-validation-loop.runbook |
| `cross-structural/cst-s0895-peptide-binder-design-validation-loop.runbook` | `peptide-binder-design-validation-loop.runbook` | 6 | 4 | KEEP ★ | best of 2 variants |

## cross-systems (2 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `cross-systems/xsys-s868-network-medicine-disease-modules.runbook` | `network-medicine-disease-modules.runbook` | 6 | 5 | KEEP |  |
| `cross-systems/xsys-s869-disease-communities-hub-regulators.runbook` | `disease-communities-hub-regulators.runbook` | 6 | 5 | KEEP |  |

## cytometry (15 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `cytometry/cy-m0771-flow-cytometry-analysis-compensate-transform-gate.runbook` | `cy-m0771-flow-cytometry-analysis-compensate-transform-gate.runbook` | 9 | 5 | KEEP |  |
| `cytometry/cy-m0772-flow-cytometry-analysis-compensate-transform-gate.runbook` | `cy-m0772-flow-cytometry-analysis-compensate-transform-gate.runbook` | 8 | 5 | KEEP |  |
| `cytometry/cy-m0773-flow-cytometry-analysis-compensate-transform-gate.runbook` | `cy-m0773-flow-cytometry-analysis-compensate-transform-gate.runbook` | 8 | 5 | KEEP |  |
| `cytometry/cy-m0774-flow-cytometry-analysis-compensate-transform-gate.runbook` | `cy-m0774-flow-cytometry-analysis-compensate-transform-gate.runbook` | 8 | 5 | KEEP |  |
| `cytometry/cy-m0775-flow-cytometry-analysis-compensate-transform-gate.runbook` | `cy-m0775-flow-cytometry-analysis-compensate-transform-gate.runbook` | 8 | 5 | KEEP |  |
| `cytometry/cy-m0776-flow-cytometry-analysis-compensate-transform-gate.runbook` | `cy-m0776-flow-cytometry-analysis-compensate-transform-gate.runbook` | 8 | 5 | KEEP |  |
| `cytometry/cy-m0777-flow-cytometry-analysis-compensate-transform-gate.runbook` | `cy-m0777-flow-cytometry-analysis-compensate-transform-gate.runbook` | 8 | 5 | KEEP |  |
| `cytometry/cy-m0778-flow-cytometry-analysis-compensate-transform-gate.runbook` | `cy-m0778-flow-cytometry-analysis-compensate-transform-gate.runbook` | 8 | 5 | KEEP |  |
| `cytometry/cy-m0779-flow-cytometry-analysis-compensate-transform-gate.runbook` | `cy-m0779-flow-cytometry-analysis-compensate-transform-gate.runbook` | 8 | 5 | KEEP |  |
| `cytometry/cy-m0780-flow-cytometry-analysis-compensate-transform-gate.runbook` | `cy-m0780-flow-cytometry-analysis-compensate-transform-gate.runbook` | 8 | 5 | KEEP |  |
| `cytometry/cy-s0781-flowjo-import-popstats-concat.runbook` | `flowjo-import-popstats-concat.runbook` | 7 | 4 | REMOVE — dup | variant of flowjo-import-popstats-concat.runbook |
| `cytometry/cy-s0782-flowjo-import-popstats-concat.runbook` | `flowjo-import-popstats-concat.runbook` | 7 | 4 | REMOVE — dup | variant of flowjo-import-popstats-concat.runbook |
| `cytometry/cy-s0783-flowjo-import-popstats-concat.runbook` | `flowjo-import-popstats-concat.runbook` | 7 | 4 | REMOVE — dup | variant of flowjo-import-popstats-concat.runbook |
| `cytometry/cy-s0784-flowjo-import-popstats-concat.runbook` | `flowjo-import-popstats-concat.runbook` | 7 | 4 | REMOVE — dup | variant of flowjo-import-popstats-concat.runbook |
| `cytometry/cy-s0785-flowjo-import-popstats-concat.runbook` | `flowjo-import-popstats-concat.runbook` | 7 | 4 | KEEP ★ | best of 5 variants |

## database (41 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `database/db-s01-pubchem-props.runbook` | `pubchem-props.runbook` | 3 | 2 | KEEP |  |
| `database/db-s02-uniprot-gene-entry.runbook` | `uniprot-gene-entry.runbook` | 4 | 3 | KEEP |  |
| `database/db-s03-opentargets-associations.runbook` | `opentargets-associations.runbook` | 4 | 3 | KEEP |  |
| `database/db-s04-chembl-search-get.runbook` | `chembl-search-get.runbook` | 4 | 3 | KEEP |  |
| `database/db-s05-unichem-crossref.runbook` | `unichem-crossref.runbook` | 4 | 3 | KEEP |  |
| `database/db-s06-ensembl-symbol-sequence.runbook` | `ensembl-symbol-sequence.runbook` | 4 | 3 | KEEP |  |
| `database/db-s07-ncbi-gene-search-fetch.runbook` | `ncbi-gene-search-fetch.runbook` | 4 | 3 | KEEP |  |
| `database/db-s08-gwas-trait-gene.runbook` | `gwas-trait-gene.runbook` | 4 | 3 | KEEP |  |
| `database/db-s09-monarch-phenotype-assoc.runbook` | `monarch-phenotype-assoc.runbook` | 4 | 3 | KEEP |  |
| `database/db-s0923-disease-gene-association-lookup.runbook` | `disease-gene-association-lookup.runbook` | 4 | 3 | KEEP ★ | best of 2 variants |
| `database/db-s0924-disease-gene-association-lookup.runbook` | `disease-gene-association-lookup.runbook` | 4 | 3 | REMOVE — dup | variant of disease-gene-association-lookup.runbook |
| `database/db-s0931-literature-evidence-retrieval.runbook` | `literature-evidence-retrieval.runbook` | 2 | 1 | REMOVE — dup | variant of literature-evidence-retrieval.runbook |
| `database/db-s0932-literature-evidence-retrieval.runbook` | `literature-evidence-retrieval.runbook` | 2 | 1 | KEEP ★ | best of 2 variants |
| `database/db-s0935-structure-lookup-and-comparison.runbook` | `structure-lookup-and-comparison.runbook` | 2 | 1 | REMOVE — dup | variant of structure-lookup-and-comparison.runbook |
| `database/db-s0936-structure-lookup-and-comparison.runbook` | `structure-lookup-and-comparison.runbook` | 2 | 1 | REMOVE — dup | variant of structure-lookup-and-comparison.runbook |
| `database/db-s0937-structure-lookup-and-comparison.runbook` | `structure-lookup-and-comparison.runbook` | 4 | 3 | KEEP ★ | best of 4 variants |
| `database/db-s0938-structure-lookup-and-comparison.runbook` | `structure-lookup-and-comparison.runbook` | 4 | 3 | REMOVE — dup | variant of structure-lookup-and-comparison.runbook |
| `database/db-s0939-pathway-enrichment-lookup.runbook` | `pathway-enrichment-lookup.runbook` | 3 | 2 | REMOVE — dup | variant of pathway-enrichment-lookup.runbook |
| `database/db-s0940-pathway-enrichment-lookup.runbook` | `pathway-enrichment-lookup.runbook` | 3 | 2 | REMOVE — dup | variant of pathway-enrichment-lookup.runbook |
| `database/db-s0941-pathway-enrichment-lookup.runbook` | `pathway-enrichment-lookup.runbook` | 3 | 2 | REMOVE — dup | variant of pathway-enrichment-lookup.runbook |
| `database/db-s0942-pathway-enrichment-lookup.runbook` | `pathway-enrichment-lookup.runbook` | 3 | 2 | REMOVE — dup | variant of pathway-enrichment-lookup.runbook |
| `database/db-s0943-pathway-enrichment-lookup.runbook` | `pathway-enrichment-lookup.runbook` | 4 | 2 | KEEP ★ | best of 6 variants |
| `database/db-s0944-pathway-enrichment-lookup.runbook` | `pathway-enrichment-lookup.runbook` | 4 | 2 | REMOVE — dup | variant of pathway-enrichment-lookup.runbook |
| `database/db-s0945-drug-label-and-safety-information-retrieval.runbook` | `drug-label-and-safety-information-retrieval.runbook` | 4 | 3 | KEEP ★ | best of 6 variants |
| `database/db-s0946-drug-label-and-safety-information-retrieval.runbook` | `drug-label-and-safety-information-retrieval.runbook` | 4 | 3 | REMOVE — dup | variant of drug-label-and-safety-information-retrieval.runbook |
| `database/db-s0947-drug-label-and-safety-information-retrieval.runbook` | `drug-label-and-safety-information-retrieval.runbook` | 4 | 2 | REMOVE — dup | variant of drug-label-and-safety-information-retrieval.runbook |
| `database/db-s0948-drug-label-and-safety-information-retrieval.runbook` | `drug-label-and-safety-information-retrieval.runbook` | 4 | 2 | REMOVE — dup | variant of drug-label-and-safety-information-retrieval.runbook |
| `database/db-s0949-drug-label-and-safety-information-retrieval.runbook` | `drug-label-and-safety-information-retrieval.runbook` | 2 | 1 | REMOVE — dup | variant of drug-label-and-safety-information-retrieval.runbook |
| `database/db-s0950-drug-label-and-safety-information-retrieval.runbook` | `drug-label-and-safety-information-retrieval.runbook` | 2 | 1 | REMOVE — dup | variant of drug-label-and-safety-information-retrieval.runbook |
| `database/db-s0951-variant-lookup-in-population-and-clinical-da.runbook` | `variant-lookup-in-population-and-clinical-da.runbook` | 5 | 4 | KEEP ★ | best of 4 variants |
| `database/db-s0952-variant-lookup-in-population-and-clinical-da.runbook` | `variant-lookup-in-population-and-clinical-da.runbook` | 5 | 4 | REMOVE — dup | variant of variant-lookup-in-population-and-clinical-da.runbook |
| `database/db-s0953-variant-lookup-in-population-and-clinical-da.runbook` | `variant-lookup-in-population-and-clinical-da.runbook` | 2 | 1 | REMOVE — dup | variant of variant-lookup-in-population-and-clinical-da.runbook |
| `database/db-s0954-variant-lookup-in-population-and-clinical-da.runbook` | `variant-lookup-in-population-and-clinical-da.runbook` | 2 | 1 | REMOVE — dup | variant of variant-lookup-in-population-and-clinical-da.runbook |
| `database/db-s0955-gene-expression-atlas-lookup.runbook` | `gene-expression-atlas-lookup.runbook` | 4 | 2 | REMOVE — dup | variant of gene-expression-atlas-lookup.runbook |
| `database/db-s0956-gene-expression-atlas-lookup.runbook` | `gene-expression-atlas-lookup.runbook` | 4 | 2 | REMOVE — dup | variant of gene-expression-atlas-lookup.runbook |
| `database/db-s0957-gene-expression-atlas-lookup.runbook` | `gene-expression-atlas-lookup.runbook` | 2 | 1 | REMOVE — dup | variant of gene-expression-atlas-lookup.runbook |
| `database/db-s0958-gene-expression-atlas-lookup.runbook` | `gene-expression-atlas-lookup.runbook` | 2 | 1 | REMOVE — dup | variant of gene-expression-atlas-lookup.runbook |
| `database/db-s0959-gene-expression-atlas-lookup.runbook` | `gene-expression-atlas-lookup.runbook` | 5 | 4 | KEEP ★ | best of 6 variants |
| `database/db-s0960-gene-expression-atlas-lookup.runbook` | `gene-expression-atlas-lookup.runbook` | 5 | 4 | REMOVE — dup | variant of gene-expression-atlas-lookup.runbook |
| `database/db-s10-pubmed-search-summaries.runbook` | `pubmed-search-summaries.runbook` | 4 | 3 | KEEP |  |
| `database/db-s11-pdb-search-entry.runbook` | `pdb-search-entry.runbook` | 4 | 3 | KEEP |  |

## de-novo-design (2 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `de-novo-design/dn-s1044-generative-de-novo-molecule-design.runbook` | `generative-de-novo-molecule-design.runbook` | 4 | 2 | REMOVE — dup | variant of generative-de-novo-molecule-design.runbook |
| `de-novo-design/dn-s1045-generative-de-novo-molecule-design.runbook` | `generative-de-novo-molecule-design.runbook` | 4 | 2 | KEEP ★ | best of 2 variants |

## diffdock (4 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `diffdock/dd-l01-dual-ligand-qc.runbook` | `dd-l01-dual-ligand-qc.runbook` | 9 | 6 | KEEP |  |
| `diffdock/dd-s01-predict-rank.runbook` | `predict-rank.runbook` | 4 | 2 | KEEP |  |
| `diffdock/dd-s02-pose-qc.runbook` | `pose-qc.runbook` | 6 | 3 | KEEP |  |
| `diffdock/dd-s03-train.runbook` | `train.runbook` | 7 | 2 | KEEP |  |

## docking (35 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `docking/dk-l01-full-dock-report.runbook` | `dk-l01-full-dock-report.runbook` | 8 | 3 | KEEP |  |
| `docking/dk-l0186-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-l0186-virtual-screen-dock-a-library-and-triage-hit.runbook` | 14 | 9 | KEEP |  |
| `docking/dk-l0187-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-l0187-virtual-screen-dock-a-library-and-triage-hit.runbook` | 14 | 9 | KEEP |  |
| `docking/dk-l0188-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-l0188-virtual-screen-dock-a-library-and-triage-hit.runbook` | 14 | 9 | KEEP |  |
| `docking/dk-l0189-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-l0189-virtual-screen-dock-a-library-and-triage-hit.runbook` | 14 | 9 | KEEP |  |
| `docking/dk-l0190-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-l0190-virtual-screen-dock-a-library-and-triage-hit.runbook` | 14 | 9 | KEEP |  |
| `docking/dk-l0191-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-l0191-virtual-screen-dock-a-library-and-triage-hit.runbook` | 14 | 9 | KEEP |  |
| `docking/dk-l0192-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-l0192-virtual-screen-dock-a-library-and-triage-hit.runbook` | 14 | 9 | KEEP |  |
| `docking/dk-l02-interaction-map.runbook` | `dk-l02-interaction-map.runbook` | 7 | 4 | KEEP |  |
| `docking/dk-l03-screen-rank.runbook` | `dk-l03-screen-rank.runbook` | 4 | 1 | KEEP |  |
| `docking/dk-m01-single-dock.runbook` | `dk-m01-single-dock.runbook` | 5 | 2 | KEEP |  |
| `docking/dk-m0158-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | `dk-m0158-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | 9 | 7 | KEEP |  |
| `docking/dk-m0159-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | `dk-m0159-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | 9 | 7 | KEEP |  |
| `docking/dk-m0160-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | `dk-m0160-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | 9 | 7 | KEEP |  |
| `docking/dk-m0161-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | `dk-m0161-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | 9 | 7 | KEEP |  |
| `docking/dk-m0162-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | `dk-m0162-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | 9 | 7 | KEEP |  |
| `docking/dk-m0163-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | `dk-m0163-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | 9 | 7 | KEEP |  |
| `docking/dk-m0164-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | `dk-m0164-dock-a-single-ligand-into-a-receptor-and-ana.runbook` | 9 | 7 | KEEP |  |
| `docking/dk-m0179-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-m0179-virtual-screen-dock-a-library-and-triage-hit.runbook` | 11 | 7 | KEEP |  |
| `docking/dk-m0180-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-m0180-virtual-screen-dock-a-library-and-triage-hit.runbook` | 11 | 7 | KEEP |  |
| `docking/dk-m0181-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-m0181-virtual-screen-dock-a-library-and-triage-hit.runbook` | 11 | 7 | KEEP |  |
| `docking/dk-m0182-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-m0182-virtual-screen-dock-a-library-and-triage-hit.runbook` | 11 | 7 | KEEP |  |
| `docking/dk-m0183-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-m0183-virtual-screen-dock-a-library-and-triage-hit.runbook` | 11 | 7 | KEEP |  |
| `docking/dk-m0184-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-m0184-virtual-screen-dock-a-library-and-triage-hit.runbook` | 11 | 7 | KEEP |  |
| `docking/dk-m0185-virtual-screen-dock-a-library-and-triage-hit.runbook` | `dk-m0185-virtual-screen-dock-a-library-and-triage-hit.runbook` | 11 | 7 | KEEP |  |
| `docking/dk-m02-smina-rescore.runbook` | `dk-m02-smina-rescore.runbook` | 7 | 2 | KEEP |  |
| `docking/dk-m03-poses-sdf-ngl.runbook` | `dk-m03-poses-sdf-ngl.runbook` | 4 | 1 | KEEP |  |
| `docking/dk-m04-batch-dock.runbook` | `dk-m04-batch-dock.runbook` | 4 | 1 | KEEP |  |
| `docking/dk-s01-receptor-fetch.runbook` | `receptor-fetch.runbook` | 4 | 1 | KEEP |  |
| `docking/dk-s02-ligand-prepare.runbook` | `ligand-prepare.runbook` | 2 | 1 | KEEP |  |
| `docking/dk-s03-box-define.runbook` | `box-define.runbook` | 3 | 1 | KEEP |  |
| `docking/dk-s04-pose-score.runbook` | `pose-score.runbook` | 7 | 2 | KEEP |  |
| `docking/dk-sv01-receptor-dock.runbook` | `dk-sv01-receptor-dock.runbook` | 5 | 2 | KEEP |  |
| `docking/dk-sv02-prep-ligand.runbook` | `dk-sv02-prep-ligand.runbook` | 2 | 1 | KEEP |  |
| `docking/dk-sv03-direct-dock.runbook` | `dk-sv03-direct-dock.runbook` | 4 | 1 | KEEP |  |

## drug-interactions (2 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `drug-interactions/di-s1080-drug-drug-interaction-checking.runbook` | `drug-drug-interaction-checking.runbook` | 3 | 2 | REMOVE — dup | variant of drug-drug-interaction-checking.runbook |
| `drug-interactions/di-s1081-drug-drug-interaction-checking.runbook` | `drug-drug-interaction-checking.runbook` | 3 | 2 | KEEP ★ | best of 2 variants |

## enzyme-kinetics (6 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `enzyme-kinetics/ek-s0812-michaelis-menten-fit.runbook` | `michaelis-menten-fit.runbook` | 2 | 1 | KEEP |  |
| `enzyme-kinetics/ek-s0813-inhibition-model-fit.runbook` | `inhibition-model-fit.runbook` | 2 | 1 | REMOVE — dup | variant of inhibition-model-fit.runbook |
| `enzyme-kinetics/ek-s0814-inhibition-model-fit.runbook` | `inhibition-model-fit.runbook` | 2 | 1 | KEEP ★ | best of 3 variants |
| `enzyme-kinetics/ek-s0815-inhibition-model-fit.runbook` | `inhibition-model-fit.runbook` | 2 | 1 | REMOVE — dup | variant of inhibition-model-fit.runbook |
| `enzyme-kinetics/ek-s0816-timecourse-simulation.runbook` | `timecourse-simulation.runbook` | 2 | 1 | KEEP ★ | best of 2 variants |
| `enzyme-kinetics/ek-s0817-timecourse-simulation.runbook` | `timecourse-simulation.runbook` | 2 | 1 | REMOVE — dup | variant of timecourse-simulation.runbook |

## flux (10 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `flux/fl-s0696-fba-growth-carbon-sources.runbook` | `fba-growth-carbon-sources.runbook` | 4 | 2 | KEEP |  |
| `flux/fl-s0697-fba-gene-knockout-flux.runbook` | `fba-gene-knockout-flux.runbook` | 4 | 2 | KEEP |  |
| `flux/fl-s0698-carbon-source-knockout-fba.runbook` | `carbon-source-knockout-fba.runbook` | 4 | 3 | KEEP |  |
| `flux/fl-s0699-gene-knockout-phenotypes-fba.runbook` | `gene-knockout-phenotypes-fba.runbook` | 5 | 3 | KEEP |  |
| `flux/fl-s0700-fva-sampling-carbon-sources.runbook` | `fva-sampling-carbon-sources.runbook` | 4 | 3 | KEEP |  |
| `flux/fl-s0701-knockout-fva-sampling.runbook` | `knockout-fva-sampling.runbook` | 5 | 3 | KEEP |  |
| `flux/fl-s0702-gapfill-draft-fba.runbook` | `gapfill-draft-fba.runbook` | 5 | 3 | KEEP |  |
| `flux/fl-s0703-gapfill-knockout-fba.runbook` | `gapfill-knockout-fba.runbook` | 5 | 3 | KEEP |  |
| `flux/fl-s0704-13c-mfa-fit-intervals.runbook` | `13c-mfa-fit-intervals.runbook` | 5 | 3 | KEEP |  |
| `flux/fl-s0705-wt-engineered-flux-comparison.runbook` | `wt-engineered-flux-comparison.runbook` | 5 | 3 | KEEP |  |

## genomics-utils (14 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `genomics-utils/gu-s1052-samtools-view-sort-index-flagstat.runbook` | `samtools-view-sort-index-flagstat.runbook` | 6 | 4 | REMOVE — dup | variant of samtools-view-sort-index-flagstat.runbook |
| `genomics-utils/gu-s1053-samtools-view-sort-index-flagstat.runbook` | `samtools-view-sort-index-flagstat.runbook` | 6 | 4 | KEEP ★ | best of 2 variants |
| `genomics-utils/gu-s1054-bcftools-view-bgzip-stats.runbook` | `bcftools-view-bgzip-stats.runbook` | 5 | 3 | REMOVE — dup | variant of bcftools-view-bgzip-stats.runbook |
| `genomics-utils/gu-s1055-bcftools-view-bgzip-stats.runbook` | `bcftools-view-bgzip-stats.runbook` | 5 | 3 | KEEP ★ | best of 2 variants |
| `genomics-utils/gu-s1056-bcftools-merge-bgzip-query.runbook` | `bcftools-merge-bgzip-query.runbook` | 4 | 2 | REMOVE — dup | variant of bcftools-merge-bgzip-query.runbook |
| `genomics-utils/gu-s1057-bcftools-merge-bgzip-query.runbook` | `bcftools-merge-bgzip-query.runbook` | 4 | 2 | KEEP ★ | best of 2 variants |
| `genomics-utils/gu-s1058-bedtools-intersect-coverage.runbook` | `bedtools-intersect-coverage.runbook` | 6 | 2 | KEEP ★ | best of 2 variants |
| `genomics-utils/gu-s1059-bedtools-intersect-coverage.runbook` | `bedtools-intersect-coverage.runbook` | 6 | 2 | REMOVE — dup | variant of bedtools-intersect-coverage.runbook |
| `genomics-utils/gu-s1060-bedtools-merge-intersect.runbook` | `bedtools-merge-intersect.runbook` | 5 | 2 | REMOVE — dup | variant of bedtools-merge-intersect.runbook |
| `genomics-utils/gu-s1061-bedtools-merge-intersect.runbook` | `bedtools-merge-intersect.runbook` | 5 | 2 | KEEP ★ | best of 2 variants |
| `genomics-utils/gu-s1062-bedtools-getfasta-seqkit-stats.runbook` | `bedtools-getfasta-seqkit-stats.runbook` | 5 | 2 | KEEP ★ | best of 2 variants |
| `genomics-utils/gu-s1063-bedtools-getfasta-seqkit-stats.runbook` | `bedtools-getfasta-seqkit-stats.runbook` | 5 | 2 | REMOVE — dup | variant of bedtools-getfasta-seqkit-stats.runbook |
| `genomics-utils/gu-s1064-faidx-getfasta.runbook` | `faidx-getfasta.runbook` | 5 | 2 | KEEP ★ | best of 2 variants |
| `genomics-utils/gu-s1065-faidx-getfasta.runbook` | `faidx-getfasta.runbook` | 5 | 2 | REMOVE — dup | variant of faidx-getfasta.runbook |

## grn (4 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `grn/grn-s844-genie3-grn-modules.runbook` | `genie3-grn-modules.runbook` | 3 | 2 | KEEP |  |
| `grn/grn-s845-genie3-tf-target-singlecell.runbook` | `genie3-tf-target-singlecell.runbook` | 3 | 2 | KEEP |  |
| `grn/grn-s846-grnboost2-regulator-centrality.runbook` | `grnboost2-regulator-centrality.runbook` | 3 | 2 | KEEP |  |
| `grn/grn-s847-grnboost2-tf-target-singlecell.runbook` | `grnboost2-tf-target-singlecell.runbook` | 3 | 2 | KEEP |  |

## gwas (20 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `gwas/gw-m0542-gwas-quality-control-and-association-testing.runbook` | `gw-m0542-gwas-quality-control-and-association-testing.runbook` | 9 | 6 | KEEP |  |
| `gwas/gw-m0543-gwas-quality-control-and-association-testing.runbook` | `gw-m0543-gwas-quality-control-and-association-testing.runbook` | 9 | 6 | KEEP |  |
| `gwas/gw-m0544-gwas-quality-control-and-association-testing.runbook` | `gw-m0544-gwas-quality-control-and-association-testing.runbook` | 9 | 6 | KEEP |  |
| `gwas/gw-m0545-gwas-quality-control-and-association-testing.runbook` | `gw-m0545-gwas-quality-control-and-association-testing.runbook` | 9 | 6 | KEEP |  |
| `gwas/gw-m0552-genotype-imputation-pipeline.runbook` | `gw-m0552-genotype-imputation-pipeline.runbook` | 10 | 6 | KEEP |  |
| `gwas/gw-m0553-genotype-imputation-pipeline.runbook` | `gw-m0553-genotype-imputation-pipeline.runbook` | 10 | 6 | KEEP |  |
| `gwas/gw-s0546-biobank-scale-association-with-mixed-models.runbook` | `biobank-scale-association-with-mixed-models.runbook` | 5 | 2 | KEEP ★ | best of 4 variants |
| `gwas/gw-s0547-biobank-scale-association-with-mixed-models.runbook` | `biobank-scale-association-with-mixed-models.runbook` | 5 | 2 | REMOVE — dup | variant of biobank-scale-association-with-mixed-models.runbook |
| `gwas/gw-s0548-biobank-scale-association-with-mixed-models.runbook` | `biobank-scale-association-with-mixed-models.runbook` | 4 | 1 | REMOVE — dup | variant of biobank-scale-association-with-mixed-models.runbook |
| `gwas/gw-s0549-biobank-scale-association-with-mixed-models.runbook` | `biobank-scale-association-with-mixed-models.runbook` | 4 | 1 | REMOVE — dup | variant of biobank-scale-association-with-mixed-models.runbook |
| `gwas/gw-s0550-genotype-imputation-pipeline.runbook` | `genotype-imputation-pipeline.runbook` | 6 | 4 | REMOVE — dup | variant of genotype-imputation-pipeline.runbook |
| `gwas/gw-s0551-genotype-imputation-pipeline.runbook` | `genotype-imputation-pipeline.runbook` | 6 | 4 | KEEP ★ | best of 2 variants |
| `gwas/gw-s0554-polygenic-risk-score-construction-and-evalua.runbook` | `polygenic-risk-score-construction-and-evalua.runbook` | 9 | 4 | KEEP ★ | best of 2 variants |
| `gwas/gw-s0555-polygenic-risk-score-construction-and-evalua.runbook` | `polygenic-risk-score-construction-and-evalua.runbook` | 9 | 4 | REMOVE — dup | variant of polygenic-risk-score-construction-and-evalua.runbook |
| `gwas/gw-s0556-fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | `fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | 6 | 2 | REMOVE — dup | variant of fine-mapping-and-colocalization-of-a-gwas-lo.runbook |
| `gwas/gw-s0557-fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | `fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | 6 | 2 | REMOVE — dup | variant of fine-mapping-and-colocalization-of-a-gwas-lo.runbook |
| `gwas/gw-s0558-fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | `fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | 6 | 2 | REMOVE — dup | variant of fine-mapping-and-colocalization-of-a-gwas-lo.runbook |
| `gwas/gw-s0559-fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | `fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | 6 | 2 | REMOVE — dup | variant of fine-mapping-and-colocalization-of-a-gwas-lo.runbook |
| `gwas/gw-s0560-fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | `fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | 7 | 2 | KEEP ★ | best of 6 variants |
| `gwas/gw-s0561-fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | `fine-mapping-and-colocalization-of-a-gwas-lo.runbook` | 7 | 2 | REMOVE — dup | variant of fine-mapping-and-colocalization-of-a-gwas-lo.runbook |

## md-analysis (4 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `md-analysis/md-s0219-kinase-convergence-qc.runbook` | `kinase-convergence-qc.runbook` | 5 | 3 | KEEP |  |
| `md-analysis/md-s0220-membrane-convergence-check.runbook` | `membrane-convergence-check.runbook` | 5 | 3 | KEEP |  |
| `md-analysis/md-s0221-kinase-interaction-stability.runbook` | `kinase-interaction-stability.runbook` | 6 | 4 | KEEP |  |
| `md-analysis/md-s0222-membrane-interaction-stability.runbook` | `membrane-interaction-stability.runbook` | 6 | 4 | KEEP |  |

## metagenomics (28 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `metagenomics/mg-m0576-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `mg-m0576-taxonomic-profiling-of-shotgun-metagenomes.runbook` | 21 | 15 | KEEP |  |
| `metagenomics/mg-m0577-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `mg-m0577-taxonomic-profiling-of-shotgun-metagenomes.runbook` | 21 | 15 | KEEP |  |
| `metagenomics/mg-m0578-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `mg-m0578-taxonomic-profiling-of-shotgun-metagenomes.runbook` | 21 | 15 | KEEP |  |
| `metagenomics/mg-m0579-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `mg-m0579-taxonomic-profiling-of-shotgun-metagenomes.runbook` | 21 | 15 | KEEP |  |
| `metagenomics/mg-m0580-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `mg-m0580-taxonomic-profiling-of-shotgun-metagenomes.runbook` | 21 | 15 | KEEP |  |
| `metagenomics/mg-m0581-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `mg-m0581-taxonomic-profiling-of-shotgun-metagenomes.runbook` | 21 | 15 | KEEP |  |
| `metagenomics/mg-m0582-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `mg-m0582-taxonomic-profiling-of-shotgun-metagenomes.runbook` | 21 | 15 | KEEP |  |
| `metagenomics/mg-s0562-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 6 | 4 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0563-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 6 | 4 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0564-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 6 | 4 | KEEP ★ | best of 14 variants |
| `metagenomics/mg-s0565-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 6 | 4 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0566-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 6 | 4 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0567-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 6 | 4 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0568-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 6 | 4 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0569-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 5 | 3 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0570-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 5 | 3 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0571-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 5 | 3 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0572-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 5 | 3 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0573-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 5 | 3 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0574-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 5 | 3 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0575-taxonomic-profiling-of-shotgun-metagenomes.runbook` | `taxonomic-profiling-of-shotgun-metagenomes.runbook` | 5 | 3 | REMOVE — dup | variant of taxonomic-profiling-of-shotgun-metagenomes.runbook |
| `metagenomics/mg-s0583-functional-profiling-of-metagenomes.runbook` | `functional-profiling-of-metagenomes.runbook` | 9 | 4 | KEEP ★ | best of 7 variants |
| `metagenomics/mg-s0584-functional-profiling-of-metagenomes.runbook` | `functional-profiling-of-metagenomes.runbook` | 9 | 4 | REMOVE — dup | variant of functional-profiling-of-metagenomes.runbook |
| `metagenomics/mg-s0585-functional-profiling-of-metagenomes.runbook` | `functional-profiling-of-metagenomes.runbook` | 9 | 4 | REMOVE — dup | variant of functional-profiling-of-metagenomes.runbook |
| `metagenomics/mg-s0586-functional-profiling-of-metagenomes.runbook` | `functional-profiling-of-metagenomes.runbook` | 9 | 4 | REMOVE — dup | variant of functional-profiling-of-metagenomes.runbook |
| `metagenomics/mg-s0587-functional-profiling-of-metagenomes.runbook` | `functional-profiling-of-metagenomes.runbook` | 9 | 4 | REMOVE — dup | variant of functional-profiling-of-metagenomes.runbook |
| `metagenomics/mg-s0588-functional-profiling-of-metagenomes.runbook` | `functional-profiling-of-metagenomes.runbook` | 9 | 4 | REMOVE — dup | variant of functional-profiling-of-metagenomes.runbook |
| `metagenomics/mg-s0589-functional-profiling-of-metagenomes.runbook` | `functional-profiling-of-metagenomes.runbook` | 9 | 4 | REMOVE — dup | variant of functional-profiling-of-metagenomes.runbook |

## methylation (4 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `methylation/me-s0480-bisulfite-sequencing-align-extract-call-dmrs.runbook` | `bisulfite-sequencing-align-extract-call-dmrs.runbook` | 20 | 1 | KEEP ★ | best of 4 variants |
| `methylation/me-s0481-bisulfite-sequencing-align-extract-call-dmrs.runbook` | `bisulfite-sequencing-align-extract-call-dmrs.runbook` | 20 | 1 | REMOVE — dup | variant of bisulfite-sequencing-align-extract-call-dmrs.runbook |
| `methylation/me-s0482-bisulfite-sequencing-align-extract-call-dmrs.runbook` | `bisulfite-sequencing-align-extract-call-dmrs.runbook` | 8 | 0 | REMOVE — dup | variant of bisulfite-sequencing-align-extract-call-dmrs.runbook |
| `methylation/me-s0483-bisulfite-sequencing-align-extract-call-dmrs.runbook` | `bisulfite-sequencing-align-extract-call-dmrs.runbook` | 8 | 0 | REMOVE — dup | variant of bisulfite-sequencing-align-extract-call-dmrs.runbook |

## mirna (4 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `mirna/mi-s0306-serum-mirna-quantify-targets.runbook` | `serum-mirna-quantify-targets.runbook` | 6 | 2 | KEEP |  |
| `mirna/mi-s0307-exosome-mirna-quantify-targets.runbook` | `exosome-mirna-quantify-targets.runbook` | 6 | 2 | KEEP |  |
| `mirna/mi-s0308-serum-mirdeep2-novel-known.runbook` | `serum-mirdeep2-novel-known.runbook` | 8 | 2 | KEEP |  |
| `mirna/mi-s0309-exosome-mirdeep2-novel-known.runbook` | `exosome-mirdeep2-novel-known.runbook` | 8 | 2 | KEEP |  |

## network (12 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `network/net-s832-ppi-network-hubs-communities.runbook` | `ppi-network-hubs-communities.runbook` | 5 | 4 | KEEP |  |
| `network/net-s833-coexpr-network-topology.runbook` | `coexpr-network-topology.runbook` | 5 | 4 | KEEP |  |
| `network/net-s834-ppi-neighborhood-paths.runbook` | `ppi-neighborhood-paths.runbook` | 4 | 3 | KEEP |  |
| `network/net-s835-coexpr-neighborhood-paths.runbook` | `coexpr-neighborhood-paths.runbook` | 4 | 3 | KEEP |  |
| `network/pkg-s840-primekg-drug-repurposing.runbook` | `primekg-drug-repurposing.runbook` | 3 | 2 | KEEP |  |
| `network/pkg-s841-primekg-target-phenotype-paths.runbook` | `primekg-target-phenotype-paths.runbook` | 3 | 2 | KEEP |  |
| `network/pkg-s842-primekg-contraindication-check.runbook` | `primekg-contraindication-check.runbook` | 2 | 1 | KEEP |  |
| `network/pkg-s843-primekg-contraindication-combo.runbook` | `primekg-contraindication-combo.runbook` | 2 | 1 | KEEP |  |
| `network/str-s836-string-ppi-network-enrichment.runbook` | `string-ppi-network-enrichment.runbook` | 4 | 2 | KEEP |  |
| `network/str-s837-string-ppi-enrichment-hitlist.runbook` | `string-ppi-enrichment-hitlist.runbook` | 4 | 2 | KEEP |  |
| `network/str-s838-string-evidence-channels.runbook` | `string-evidence-channels.runbook` | 4 | 3 | KEEP |  |
| `network/str-s839-string-evidence-channels-hitlist.runbook` | `string-evidence-channels-hitlist.runbook` | 4 | 3 | KEEP |  |

## pangenome (4 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pangenome/pg-s0614-roary-pan-partition.runbook` | `roary-pan-partition.runbook` | 7 | 3 | KEEP ★ | best of 2 variants |
| `pangenome/pg-s0615-roary-pan-partition.runbook` | `roary-pan-partition.runbook` | 7 | 3 | REMOVE — dup | variant of roary-pan-partition.runbook |
| `pangenome/pg-s0616-panaroo-pan-partition.runbook` | `panaroo-pan-partition.runbook` | 7 | 3 | KEEP ★ | best of 2 variants |
| `pangenome/pg-s0617-panaroo-pan-partition.runbook` | `panaroo-pan-partition.runbook` | 7 | 3 | REMOVE — dup | variant of panaroo-pan-partition.runbook |

## peptides (12 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `peptides/pp-s0229-phage-properties-motifs.runbook` | `phage-properties-motifs.runbook` | 5 | 3 | KEEP |  |
| `peptides/pp-s0230-amp-properties-motifs.runbook` | `amp-properties-motifs.runbook` | 5 | 3 | KEEP |  |
| `peptides/pp-s0231-phage-dna-translate-motifs.runbook` | `phage-dna-translate-motifs.runbook` | 7 | 4 | KEEP |  |
| `peptides/pp-s0232-amp-dna-translate-motifs.runbook` | `amp-dna-translate-motifs.runbook` | 7 | 4 | KEEP |  |
| `peptides/pp-s0233-mrna-display-enrichment-motifs.runbook` | `mrna-display-enrichment-motifs.runbook` | 8 | 4 | KEEP |  |
| `peptides/pp-s0234-rapid-display-enrichment-motifs.runbook` | `rapid-display-enrichment-motifs.runbook` | 8 | 4 | KEEP |  |
| `peptides/pp-s0235-mrna-display-enrich-boltz.runbook` | `mrna-display-enrich-boltz.runbook` | 9 | 5 | KEEP |  |
| `peptides/pp-s0236-rapid-enrich-boltz-macrocycle.runbook` | `rapid-enrich-boltz-macrocycle.runbook` | 9 | 5 | KEEP |  |
| `peptides/pp-s0237-stapled-peptide-structure.runbook` | `stapled-peptide-structure.runbook` | 5 | 4 | KEEP |  |
| `peptides/pp-s0238-inhibitor-conformation-prediction.runbook` | `inhibitor-conformation-prediction.runbook` | 5 | 4 | KEEP |  |
| `peptides/pp-s0239-stapled-peptide-smiles-structure.runbook` | `stapled-peptide-smiles-structure.runbook` | 5 | 4 | KEEP |  |
| `peptides/pp-s0240-inhibitor-smiles-conformation.runbook` | `inhibitor-smiles-conformation.runbook` | 5 | 4 | KEEP |  |

## phylogenetics (6 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `phylogenetics/ph-m01-mafft-stats-trimal-iqtree-root.runbook` | `ph-m01-mafft-stats-trimal-iqtree-root.runbook` | 7 | 6 | KEEP |  |
| `phylogenetics/ph-s01-mafft-trimal-fasttree.runbook` | `mafft-trimal-fasttree.runbook` | 5 | 4 | KEEP |  |
| `phylogenetics/ph-s02-mafft-clipkit-iqtree.runbook` | `mafft-clipkit-iqtree.runbook` | 5 | 4 | KEEP |  |
| `phylogenetics/py-l1008-pathogen-surveillance-download-assemble-resistome-ph.runbook` | `py-l1008-pathogen-surveillance-download-assemble-resistome-ph.runbook` | 15 | 12 | KEEP |  |
| `phylogenetics/py-l1009-pathogen-surveillance-download-assemble-resistome-ph.runbook` | `py-l1009-pathogen-surveillance-download-assemble-resistome-ph.runbook` | 15 | 12 | KEEP |  |
| `phylogenetics/py-l1010-pathogen-surveillance-download-assemble-resistome-ph.runbook` | `py-l1010-pathogen-surveillance-download-assemble-resistome-ph.runbook` | 15 | 12 | KEEP |  |

## pipeline-cancer-multiomics (2 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pipeline-cancer-multiomics/cancer-l0980-tumor-genomic-transcriptomic-charact.runbook` | `cancer-l0980-tumor-genomic-transcriptomic-charact.runbook` | 25 | 9 | KEEP |  |
| `pipeline-cancer-multiomics/cancer-l0981-tumor-genomic-transcriptomic-charact.runbook` | `cancer-l0981-tumor-genomic-transcriptomic-charact.runbook` | 25 | 9 | KEEP |  |

## pipeline-chipseq-full (2 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pipeline-chipseq-full/chipse-l0994-complete-chip-seq-characterization-o.runbook` | `chipse-l0994-complete-chip-seq-characterization-o.runbook` | 22 | 12 | KEEP |  |
| `pipeline-chipseq-full/chipse-l0995-complete-chip-seq-characterization-o.runbook` | `chipse-l0995-complete-chip-seq-characterization-o.runbook` | 22 | 12 | KEEP |  |

## pipeline-drug-campaign (3 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pipeline-drug-campaign/drugca-l0982-full-hit-finding-campaign-target-cur.runbook` | `drugca-l0982-full-hit-finding-campaign-target-cur.runbook` | 16 | 14 | KEEP |  |
| `pipeline-drug-campaign/drugca-l0983-full-hit-finding-campaign-target-cur.runbook` | `drugca-l0983-full-hit-finding-campaign-target-cur.runbook` | 16 | 14 | KEEP |  |
| `pipeline-drug-campaign/drugca-l0984-full-hit-finding-campaign-target-cur.runbook` | `drugca-l0984-full-hit-finding-campaign-target-cur.runbook` | 16 | 14 | KEEP |  |

## pipeline-epigenetics-multi (3 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pipeline-epigenetics-multi/epigen-l1005-multi-layer-epigenetic-regulatory-an.runbook` | `epigen-l1005-multi-layer-epigenetic-regulatory-an.runbook` | 26 | 11 | KEEP |  |
| `pipeline-epigenetics-multi/epigen-l1006-multi-layer-epigenetic-regulatory-an.runbook` | `epigen-l1006-multi-layer-epigenetic-regulatory-an.runbook` | 26 | 11 | KEEP |  |
| `pipeline-epigenetics-multi/epigen-l1007-multi-layer-epigenetic-regulatory-an.runbook` | `epigen-l1007-multi-layer-epigenetic-regulatory-an.runbook` | 26 | 11 | KEEP |  |

## pipeline-epitope-therapeutics (3 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pipeline-epitope-therapeutics/epitop-l0996-computational-peptide-therapeutic-de.runbook` | `epitop-l0996-computational-peptide-therapeutic-de.runbook` | 17 | 9 | KEEP |  |
| `pipeline-epitope-therapeutics/epitop-l0997-computational-peptide-therapeutic-de.runbook` | `epitop-l0997-computational-peptide-therapeutic-de.runbook` | 17 | 9 | KEEP |  |
| `pipeline-epitope-therapeutics/epitop-l0998-computational-peptide-therapeutic-de.runbook` | `epitop-l0998-computational-peptide-therapeutic-de.runbook` | 17 | 9 | KEEP |  |

## pipeline-gwas-full (3 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pipeline-gwas-full/gwasfu-l0991-complete-gwas-qc-to-fine-mapping-to-.runbook` | `gwasfu-l0991-complete-gwas-qc-to-fine-mapping-to-.runbook` | 21 | 12 | KEEP |  |
| `pipeline-gwas-full/gwasfu-l0992-complete-gwas-qc-to-fine-mapping-to-.runbook` | `gwasfu-l0992-complete-gwas-qc-to-fine-mapping-to-.runbook` | 21 | 12 | KEEP |  |
| `pipeline-gwas-full/gwasfu-l0993-complete-gwas-qc-to-fine-mapping-to-.runbook` | `gwasfu-l0993-complete-gwas-qc-to-fine-mapping-to-.runbook` | 21 | 12 | KEEP |  |

## pipeline-metagenome-full (3 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pipeline-metagenome-full/metage-l0988-complete-metagenome-analysis-profili.runbook` | `metage-l0988-complete-metagenome-analysis-profili.runbook` | 22 | 11 | KEEP |  |
| `pipeline-metagenome-full/metage-l0989-complete-metagenome-analysis-profili.runbook` | `metage-l0989-complete-metagenome-analysis-profili.runbook` | 22 | 11 | KEEP |  |
| `pipeline-metagenome-full/metage-l0990-complete-metagenome-analysis-profili.runbook` | `metage-l0990-complete-metagenome-analysis-profili.runbook` | 22 | 11 | KEEP |  |

## pipeline-protein-engineering (3 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pipeline-protein-engineering/protei-l1002-complete-de-novo-protein-design-and-.runbook` | `protei-l1002-complete-de-novo-protein-design-and-.runbook` | 0 | 0 | REMOVE — empty | zero nodes |
| `pipeline-protein-engineering/protei-l1003-complete-de-novo-protein-design-and-.runbook` | `protei-l1003-complete-de-novo-protein-design-and-.runbook` | 20 | 9 | KEEP |  |
| `pipeline-protein-engineering/protei-l1004-complete-de-novo-protein-design-and-.runbook` | `protei-l1004-complete-de-novo-protein-design-and-.runbook` | 20 | 9 | KEEP |  |

## pipeline-proteomics-full (3 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pipeline-proteomics-full/proteo-l1011-complete-proteomics-biomarker-study.runbook` | `proteo-l1011-complete-proteomics-biomarker-study.runbook` | 9 | 8 | KEEP |  |
| `pipeline-proteomics-full/proteo-l1012-complete-proteomics-biomarker-study.runbook` | `proteo-l1012-complete-proteomics-biomarker-study.runbook` | 9 | 8 | KEEP |  |
| `pipeline-proteomics-full/proteo-l1013-complete-proteomics-biomarker-study.runbook` | `proteo-l1013-complete-proteomics-biomarker-study.runbook` | 9 | 8 | KEEP |  |

## pipeline-rare-disease (6 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pipeline-rare-disease/raredi-l0973-complete-rare-disease-diagnostic-pip.runbook` | `raredi-l0973-complete-rare-disease-diagnostic-pip.runbook` | 19 | 12 | KEEP |  |
| `pipeline-rare-disease/raredi-l0974-complete-rare-disease-diagnostic-pip.runbook` | `raredi-l0974-complete-rare-disease-diagnostic-pip.runbook` | 19 | 12 | KEEP |  |
| `pipeline-rare-disease/raredi-l0975-complete-rare-disease-diagnostic-pip.runbook` | `raredi-l0975-complete-rare-disease-diagnostic-pip.runbook` | 19 | 12 | KEEP |  |
| `pipeline-rare-disease/raredi-l0976-complete-rare-disease-diagnostic-pip.runbook` | `raredi-l0976-complete-rare-disease-diagnostic-pip.runbook` | 20 | 11 | KEEP |  |
| `pipeline-rare-disease/raredi-l0977-complete-rare-disease-diagnostic-pip.runbook` | `raredi-l0977-complete-rare-disease-diagnostic-pip.runbook` | 20 | 11 | KEEP |  |
| `pipeline-rare-disease/raredi-l0978-complete-rare-disease-diagnostic-pip.runbook` | `raredi-l0978-complete-rare-disease-diagnostic-pip.runbook` | 20 | 11 | KEEP |  |

## pipeline-spatial-multiomics (3 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `pipeline-spatial-multiomics/spatia-l0999-complete-spatial-multi-omic-tissue-a.runbook` | `spatia-l0999-complete-spatial-multi-omic-tissue-a.runbook` | 14 | 12 | KEEP |  |
| `pipeline-spatial-multiomics/spatia-l1000-complete-spatial-multi-omic-tissue-a.runbook` | `spatia-l1000-complete-spatial-multi-omic-tissue-a.runbook` | 14 | 12 | KEEP |  |
| `pipeline-spatial-multiomics/spatia-l1001-complete-spatial-multi-omic-tissue-a.runbook` | `spatia-l1001-complete-spatial-multi-omic-tissue-a.runbook` | 14 | 12 | KEEP |  |

## ppi-affinity (2 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `ppi-affinity/prd-s1082-ppi-affinity-mutant-comparison.runbook` | `ppi-affinity-mutant-comparison.runbook` | 3 | 2 | KEEP |  |
| `ppi-affinity/prd-s1083-interface-design-dg-ranking.runbook` | `interface-design-dg-ranking.runbook` | 3 | 2 | KEEP |  |

## protein-design (6 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `protein-design/pd-s0223-il6-binder-design-qc.runbook` | `il6-binder-design-qc.runbook` | 10 | 4 | KEEP |  |
| `protein-design/pd-s0224-spike-epitope-binder-design-qc.runbook` | `spike-epitope-binder-design-qc.runbook` | 10 | 4 | KEEP |  |
| `protein-design/pd-s0225-il6-ligandmpnn-derep-qc.runbook` | `il6-ligandmpnn-derep-qc.runbook` | 12 | 5 | KEEP |  |
| `protein-design/pd-s0226-spike-ligandmpnn-derep-qc.runbook` | `spike-ligandmpnn-derep-qc.runbook` | 12 | 5 | KEEP |  |
| `protein-design/pd-s0227-il6-solublempnn-ipsae.runbook` | `il6-solublempnn-ipsae.runbook` | 8 | 3 | KEEP |  |
| `protein-design/pd-s0228-spike-solublempnn-ipsae.runbook` | `spike-solublempnn-ipsae.runbook` | 8 | 3 | KEEP |  |

## proteomics (24 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `proteomics/pt-m0666-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0666-label-free-proteomics-import-normalize-diffe.runbook` | 7 | 6 | KEEP |  |
| `proteomics/pt-m0667-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0667-label-free-proteomics-import-normalize-diffe.runbook` | 7 | 6 | KEEP |  |
| `proteomics/pt-m0668-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0668-label-free-proteomics-import-normalize-diffe.runbook` | 7 | 6 | KEEP |  |
| `proteomics/pt-m0669-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0669-label-free-proteomics-import-normalize-diffe.runbook` | 7 | 6 | KEEP |  |
| `proteomics/pt-m0670-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0670-label-free-proteomics-import-normalize-diffe.runbook` | 7 | 6 | KEEP |  |
| `proteomics/pt-m0671-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0671-label-free-proteomics-import-normalize-diffe.runbook` | 7 | 6 | KEEP |  |
| `proteomics/pt-m0672-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0672-label-free-proteomics-import-normalize-diffe.runbook` | 9 | 8 | KEEP |  |
| `proteomics/pt-m0673-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0673-label-free-proteomics-import-normalize-diffe.runbook` | 9 | 8 | KEEP |  |
| `proteomics/pt-m0674-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0674-label-free-proteomics-import-normalize-diffe.runbook` | 9 | 8 | KEEP |  |
| `proteomics/pt-m0675-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0675-label-free-proteomics-import-normalize-diffe.runbook` | 9 | 8 | KEEP |  |
| `proteomics/pt-m0676-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0676-label-free-proteomics-import-normalize-diffe.runbook` | 9 | 8 | KEEP |  |
| `proteomics/pt-m0677-label-free-proteomics-import-normalize-diffe.runbook` | `pt-m0677-label-free-proteomics-import-normalize-diffe.runbook` | 9 | 8 | KEEP |  |
| `proteomics/pt-s0678-label-free-proteomics-import-normalize-diffe.runbook` | `label-free-proteomics-import-normalize-diffe.runbook` | 5 | 4 | KEEP ★ | best of 6 variants |
| `proteomics/pt-s0679-label-free-proteomics-import-normalize-diffe.runbook` | `label-free-proteomics-import-normalize-diffe.runbook` | 5 | 4 | REMOVE — dup | variant of label-free-proteomics-import-normalize-diffe.runbook |
| `proteomics/pt-s0680-label-free-proteomics-import-normalize-diffe.runbook` | `label-free-proteomics-import-normalize-diffe.runbook` | 5 | 4 | REMOVE — dup | variant of label-free-proteomics-import-normalize-diffe.runbook |
| `proteomics/pt-s0681-label-free-proteomics-import-normalize-diffe.runbook` | `label-free-proteomics-import-normalize-diffe.runbook` | 5 | 4 | REMOVE — dup | variant of label-free-proteomics-import-normalize-diffe.runbook |
| `proteomics/pt-s0682-label-free-proteomics-import-normalize-diffe.runbook` | `label-free-proteomics-import-normalize-diffe.runbook` | 5 | 4 | REMOVE — dup | variant of label-free-proteomics-import-normalize-diffe.runbook |
| `proteomics/pt-s0683-label-free-proteomics-import-normalize-diffe.runbook` | `label-free-proteomics-import-normalize-diffe.runbook` | 5 | 4 | REMOVE — dup | variant of label-free-proteomics-import-normalize-diffe.runbook |
| `proteomics/pt-s0684-proteomics-qc-only-assessment.runbook` | `proteomics-qc-only-assessment.runbook` | 3 | 2 | KEEP ★ | best of 6 variants |
| `proteomics/pt-s0685-proteomics-qc-only-assessment.runbook` | `proteomics-qc-only-assessment.runbook` | 3 | 2 | REMOVE — dup | variant of proteomics-qc-only-assessment.runbook |
| `proteomics/pt-s0686-proteomics-qc-only-assessment.runbook` | `proteomics-qc-only-assessment.runbook` | 3 | 2 | REMOVE — dup | variant of proteomics-qc-only-assessment.runbook |
| `proteomics/pt-s0687-proteomics-qc-only-assessment.runbook` | `proteomics-qc-only-assessment.runbook` | 3 | 2 | REMOVE — dup | variant of proteomics-qc-only-assessment.runbook |
| `proteomics/pt-s0688-proteomics-qc-only-assessment.runbook` | `proteomics-qc-only-assessment.runbook` | 3 | 2 | REMOVE — dup | variant of proteomics-qc-only-assessment.runbook |
| `proteomics/pt-s0689-proteomics-qc-only-assessment.runbook` | `proteomics-qc-only-assessment.runbook` | 3 | 2 | REMOVE — dup | variant of proteomics-qc-only-assessment.runbook |

## qsar (11 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `qsar/qs-m0116-cdk2-qsar-train-predict.runbook` | `qs-m0116-cdk2-qsar-train-predict.runbook` | 7 | 5 | KEEP |  |
| `qsar/qs-m0117-solubility-qsar-train-predict.runbook` | `qs-m0117-solubility-qsar-train-predict.runbook` | 7 | 5 | KEEP |  |
| `qsar/qs-m0118-inhibition-qsar-virtual-screen.runbook` | `qs-m0118-inhibition-qsar-virtual-screen.runbook` | 7 | 5 | KEEP |  |
| `qsar/qs-m0119-cdk2-qsar-applicability-domain.runbook` | `qs-m0119-cdk2-qsar-applicability-domain.runbook` | 7 | 5 | KEEP |  |
| `qsar/qs-m0120-solubility-qsar-applicability-domain.runbook` | `qs-m0120-solubility-qsar-applicability-domain.runbook` | 7 | 5 | KEEP |  |
| `qsar/qs-m0121-inhibition-qsar-applicability-domain.runbook` | `qs-m0121-inhibition-qsar-applicability-domain.runbook` | 7 | 5 | KEEP |  |
| `qsar/qs-m0122-cdk2-qsar-scaffold-split-cv.runbook` | `qs-m0122-cdk2-qsar-scaffold-split-cv.runbook` | 6 | 5 | KEEP |  |
| `qsar/qs-m0123-solubility-qsar-scaffold-split-cv.runbook` | `qs-m0123-solubility-qsar-scaffold-split-cv.runbook` | 6 | 5 | KEEP |  |
| `qsar/qs-m0124-inhibition-qsar-scaffold-split-cv.runbook` | `qs-m0124-inhibition-qsar-scaffold-split-cv.runbook` | 6 | 5 | KEEP |  |
| `qsar/qs-s0125-tdc-herg-benchmark.runbook` | `tdc-herg-benchmark.runbook` | 6 | 5 | KEEP |  |
| `qsar/qs-s0126-tdc-caco2-benchmark.runbook` | `tdc-caco2-benchmark.runbook` | 6 | 5 | KEEP |  |

## rdkit (49 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `rdkit/rd-l01-virtual-triage.runbook` | `rd-l01-virtual-triage.runbook` | 8 | 6 | KEEP |  |
| `rdkit/rd-l02-salt-to-parent.runbook` | `rd-l02-salt-to-parent.runbook` | 6 | 5 | KEEP |  |
| `rdkit/rd-l03-hit-expansion.runbook` | `rd-l03-hit-expansion.runbook` | 6 | 5 | KEEP |  |
| `rdkit/rd-l04-3d-alignment.runbook` | `rd-l04-3d-alignment.runbook` | 7 | 5 | KEEP |  |
| `rdkit/rd-l05-tautomer-profile.runbook` | `rd-l05-tautomer-profile.runbook` | 6 | 5 | KEEP |  |
| `rdkit/rd-l06-sar-prep.runbook` | `rd-l06-sar-prep.runbook` | 7 | 6 | KEEP |  |
| `rdkit/rd-l07-filter-triage.runbook` | `rd-l07-filter-triage.runbook` | 7 | 5 | KEEP |  |
| `rdkit/rd-l08-3d-qc-chain.runbook` | `rd-l08-3d-qc-chain.runbook` | 6 | 5 | KEEP |  |
| `rdkit/rd-l09-synthesis-qc.runbook` | `rd-l09-synthesis-qc.runbook` | 8 | 5 | KEEP |  |
| `rdkit/rd-l10-diversity-report.runbook` | `rd-l10-diversity-report.runbook` | 6 | 5 | KEEP |  |
| `rdkit/rd-l11-multi-ligand-panel.runbook` | `rd-l11-multi-ligand-panel.runbook` | 7 | 4 | KEEP |  |
| `rdkit/rd-l12-fragment-expansion.runbook` | `rd-l12-fragment-expansion.runbook` | 4 | 3 | KEEP |  |
| `rdkit/rd-l13-cluster-library.runbook` | `rd-l13-cluster-library.runbook` | 3 | 2 | KEEP |  |
| `rdkit/rd-l14-enum-shape-panel.runbook` | `rd-l14-enum-shape-panel.runbook` | 6 | 3 | KEEP |  |
| `rdkit/rd-l15-fragment-cluster.runbook` | `rd-l15-fragment-cluster.runbook` | 5 | 4 | KEEP |  |
| `rdkit/rd-m01-library-clustering.runbook` | `rd-m01-library-clustering.runbook` | 4 | 3 | KEEP |  |
| `rdkit/rd-m02-analog-finder.runbook` | `rd-m02-analog-finder.runbook` | 6 | 3 | KEEP |  |
| `rdkit/rd-m03-conformer-export-reload.runbook` | `rd-m03-conformer-export-reload.runbook` | 5 | 4 | KEEP |  |
| `rdkit/rd-m04-scaffold-scan.runbook` | `rd-m04-scaffold-scan.runbook` | 5 | 3 | KEEP |  |
| `rdkit/rd-m05-amide-coupling.runbook` | `rd-m05-amide-coupling.runbook` | 5 | 3 | KEEP |  |
| `rdkit/rd-m06-curation-chain.runbook` | `rd-m06-curation-chain.runbook` | 9 | 8 | KEEP |  |
| `rdkit/rd-m06-salt-standardize.runbook` | `rd-m06-salt-standardize.runbook` | 3 | 2 | KEEP |  |
| `rdkit/rd-m07-brics-elaboration.runbook` | `rd-m07-brics-elaboration.runbook` | 3 | 2 | KEEP |  |
| `rdkit/rd-m08-series-mcs.runbook` | `rd-m08-series-mcs.runbook` | 3 | 2 | KEEP |  |
| `rdkit/rd-m09-similarity-map.runbook` | `rd-m09-similarity-map.runbook` | 4 | 3 | KEEP |  |
| `rdkit/rd-m10-shape-profile.runbook` | `rd-m10-shape-profile.runbook` | 4 | 3 | KEEP |  |
| `rdkit/rd-m11-fragment-rebuild.runbook` | `rd-m11-fragment-rebuild.runbook` | 3 | 2 | KEEP |  |
| `rdkit/rd-m12-property-panel.runbook` | `rd-m12-property-panel.runbook` | 4 | 3 | KEEP |  |
| `rdkit/rd-m13-tautomer-desc-panel.runbook` | `rd-m13-tautomer-desc-panel.runbook` | 4 | 2 | KEEP |  |
| `rdkit/rd-m14-stereo-fp-panel.runbook` | `rd-m14-stereo-fp-panel.runbook` | 4 | 2 | KEEP |  |
| `rdkit/rd-m15-mcs-pair.runbook` | `rd-m15-mcs-pair.runbook` | 4 | 2 | KEEP |  |
| `rdkit/rd-s01-library-reformat.runbook` | `library-reformat.runbook` | 3 | 2 | KEEP |  |
| `rdkit/rd-s02-compound-profile.runbook` | `compound-profile.runbook` | 3 | 2 | KEEP |  |
| `rdkit/rd-s03-qed-check.runbook` | `qed-check.runbook` | 3 | 2 | KEEP |  |
| `rdkit/rd-s04-pains-screen.runbook` | `pains-screen.runbook` | 2 | 1 | KEEP |  |
| `rdkit/rd-s05-tautomer-scan.runbook` | `tautomer-scan.runbook` | 2 | 1 | KEEP |  |
| `rdkit/rd-s06-stereo-expand.runbook` | `stereo-expand.runbook` | 2 | 1 | KEEP |  |
| `rdkit/rd-s07-format-convert.runbook` | `format-convert.runbook` | 2 | 1 | KEEP |  |
| `rdkit/rd-s08-structure-draw.runbook` | `structure-draw.runbook` | 2 | 1 | KEEP |  |
| `rdkit/rd-s09-gasteiger-charges.runbook` | `gasteiger-charges.runbook` | 2 | 1 | KEEP |  |
| `rdkit/rd-s10-hydrogen-handling.runbook` | `hydrogen-handling.runbook` | 2 | 1 | KEEP |  |
| `rdkit/rd-s11-desc-fingerprint.runbook` | `desc-fingerprint.runbook` | 3 | 2 | KEEP |  |
| `rdkit/rd-s12-qed-3d-shape.runbook` | `qed-3d-shape.runbook` | 3 | 2 | KEEP |  |
| `rdkit/rd-s13-tautomer-stereo.runbook` | `tautomer-stereo.runbook` | 4 | 2 | KEEP |  |
| `rdkit/rd-s14-scaffold-fragment.runbook` | `scaffold-fragment.runbook` | 4 | 2 | KEEP |  |
| `rdkit/rd-s15-conformer-chiral-fp.runbook` | `conformer-chiral-fp.runbook` | 4 | 2 | KEEP |  |
| `rdkit/rd-sv01-std-taut-murcko-draw.runbook` | `rd-sv01-std-taut-murcko-draw.runbook` | 6 | 5 | KEEP |  |
| `rdkit/rd-sv02-std-druglikeness.runbook` | `rd-sv02-std-druglikeness.runbook` | 3 | 2 | KEEP |  |
| `rdkit/rd-sv03-stereo-grid-desc.runbook` | `rd-sv03-stereo-grid-desc.runbook` | 5 | 3 | KEEP |  |

## rdkit-docking (28 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `rdkit-docking/rdk-dk-l01-virtual-screen.runbook` | `rdk-dk-l01-virtual-screen.runbook` | 8 | 3 | KEEP |  |
| `rdkit-docking/rdk-dk-l02-sar-dock.runbook` | `rdk-dk-l02-sar-dock.runbook` | 7 | 3 | KEEP |  |
| `rdkit-docking/rdk-dk-l03-expansion-dock.runbook` | `rdk-dk-l03-expansion-dock.runbook` | 8 | 4 | KEEP |  |
| `rdkit-docking/rdk-dk-l04-expansion-dock-pb.runbook` | `rdk-dk-l04-expansion-dock-pb.runbook` | 9 | 7 | KEEP |  |
| `rdkit-docking/rdk-dk-l05-tautomer-panel-dock.runbook` | `rdk-dk-l05-tautomer-panel-dock.runbook` | 9 | 7 | KEEP |  |
| `rdkit-docking/rdk-dk-l06-stereo-panel-dock.runbook` | `rdk-dk-l06-stereo-panel-dock.runbook` | 10 | 8 | KEEP |  |
| `rdkit-docking/rdk-dk-l07-fragment-cluster-dock.runbook` | `rdk-dk-l07-fragment-cluster-dock.runbook` | 10 | 8 | KEEP |  |
| `rdkit-docking/rdk-dk-l08-library-cluster-dock.runbook` | `rdk-dk-l08-library-cluster-dock.runbook` | 9 | 7 | KEEP |  |
| `rdkit-docking/rdk-dk-m01-triage-dock.runbook` | `rdk-dk-m01-triage-dock.runbook` | 11 | 5 | KEEP |  |
| `rdkit-docking/rdk-dk-m02-conformer-dock.runbook` | `rdk-dk-m02-conformer-dock.runbook` | 8 | 4 | KEEP |  |
| `rdkit-docking/rdk-dk-m03-pose-descriptors.runbook` | `rdk-dk-m03-pose-descriptors.runbook` | 9 | 4 | KEEP |  |
| `rdkit-docking/rdk-dk-m04-desc-dock-pb.runbook` | `rdk-dk-m04-desc-dock-pb.runbook` | 7 | 5 | KEEP |  |
| `rdkit-docking/rdk-dk-m05-qed-dock-pb.runbook` | `rdk-dk-m05-qed-dock-pb.runbook` | 7 | 5 | KEEP |  |
| `rdkit-docking/rdk-dk-m06-tautomer-dock-pb.runbook` | `rdk-dk-m06-tautomer-dock-pb.runbook` | 8 | 6 | KEEP |  |
| `rdkit-docking/rdk-dk-m07-stereo-dock-pb.runbook` | `rdk-dk-m07-stereo-dock-pb.runbook` | 8 | 6 | KEEP |  |
| `rdkit-docking/rdk-dk-m08-conformer-dock-pb.runbook` | `rdk-dk-m08-conformer-dock-pb.runbook` | 8 | 6 | KEEP |  |
| `rdkit-docking/rdk-dk-s01-qed-gate.runbook` | `rdk-dk-s01-qed-gate.runbook` | 6 | 3 | KEEP |  |
| `rdkit-docking/rdk-dk-s02-standardize-prepare.runbook` | `rdk-dk-s02-standardize-prepare.runbook` | 5 | 3 | KEEP |  |
| `rdkit-docking/rdk-dk-s03-tautomer-prepare.runbook` | `rdk-dk-s03-tautomer-prepare.runbook` | 3 | 2 | KEEP |  |
| `rdkit-docking/rdk-dk-s04-descriptor-prepare.runbook` | `rdk-dk-s04-descriptor-prepare.runbook` | 3 | 2 | KEEP |  |
| `rdkit-docking/rdk-dk-s05-smiles-to-dock.runbook` | `rdk-dk-s05-smiles-to-dock.runbook` | 5 | 3 | KEEP |  |
| `rdkit-docking/rdk-dk-s06-desc-dock.runbook` | `rdk-dk-s06-desc-dock.runbook` | 6 | 4 | KEEP |  |
| `rdkit-docking/rdk-dk-s07-qed-dock.runbook` | `rdk-dk-s07-qed-dock.runbook` | 6 | 4 | KEEP |  |
| `rdkit-docking/rdk-dk-s08-conformer-dock.runbook` | `rdk-dk-s08-conformer-dock.runbook` | 6 | 4 | KEEP |  |
| `rdkit-docking/rdk-dk-s09-tautomer-dock.runbook` | `rdk-dk-s09-tautomer-dock.runbook` | 6 | 4 | KEEP |  |
| `rdkit-docking/rdk-dk-sv01-smiles-to-dock.runbook` | `rdk-dk-sv01-smiles-to-dock.runbook` | 7 | 4 | KEEP |  |
| `rdkit-docking/rdk-dk-sv02-std-screen.runbook` | `rdk-dk-sv02-std-screen.runbook` | 3 | 2 | KEEP |  |
| `rdkit-docking/rdk-dk-sv03-std-conf-prep.runbook` | `rdk-dk-sv03-std-conf-prep.runbook` | 5 | 4 | KEEP |  |

## riboseq (2 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `riboseq/rb-s0310-yeast-stress-psite-orfs.runbook` | `yeast-stress-psite-orfs.runbook` | 8 | 3 | KEEP |  |
| `riboseq/rb-s0311-qc-noncanonical-orfs.runbook` | `qc-noncanonical-orfs.runbook` | 8 | 3 | KEEP |  |

## rna-seq (57 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `rna-seq/rs-m0241-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0241-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0242-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0242-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0243-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0243-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0244-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0244-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0245-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0245-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0246-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0246-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0247-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0247-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0248-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0248-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0249-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0249-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0250-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0250-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0251-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0251-full-bulk-rna-seq-differential-expression-pi.runbook` | 51 | 30 | KEEP |  |
| `rna-seq/rs-m0252-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0252-full-bulk-rna-seq-differential-expression-pi.runbook` | 51 | 30 | KEEP |  |
| `rna-seq/rs-m0253-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0253-full-bulk-rna-seq-differential-expression-pi.runbook` | 51 | 30 | KEEP |  |
| `rna-seq/rs-m0254-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0254-full-bulk-rna-seq-differential-expression-pi.runbook` | 51 | 30 | KEEP |  |
| `rna-seq/rs-m0255-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0255-full-bulk-rna-seq-differential-expression-pi.runbook` | 51 | 30 | KEEP |  |
| `rna-seq/rs-m0256-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0256-full-bulk-rna-seq-differential-expression-pi.runbook` | 51 | 30 | KEEP |  |
| `rna-seq/rs-m0257-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0257-full-bulk-rna-seq-differential-expression-pi.runbook` | 51 | 30 | KEEP |  |
| `rna-seq/rs-m0258-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0258-full-bulk-rna-seq-differential-expression-pi.runbook` | 51 | 30 | KEEP |  |
| `rna-seq/rs-m0259-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0259-full-bulk-rna-seq-differential-expression-pi.runbook` | 51 | 30 | KEEP |  |
| `rna-seq/rs-m0260-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0260-full-bulk-rna-seq-differential-expression-pi.runbook` | 51 | 30 | KEEP |  |
| `rna-seq/rs-m0261-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0261-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0262-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0262-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0263-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0263-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0264-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0264-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0265-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0265-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0266-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0266-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0267-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0267-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0268-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0268-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0269-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0269-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-m0270-full-bulk-rna-seq-differential-expression-pi.runbook` | `rs-m0270-full-bulk-rna-seq-differential-expression-pi.runbook` | 58 | 37 | KEEP |  |
| `rna-seq/rs-s0271-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 11 | 4 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0272-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 11 | 4 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0273-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 11 | 4 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0274-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 11 | 4 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0275-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 11 | 4 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0276-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 11 | 4 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0277-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 11 | 4 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0278-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 11 | 4 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0279-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 11 | 4 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0280-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 14 | 7 | KEEP ★ | best of 18 variants |
| `rna-seq/rs-s0281-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 14 | 7 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0282-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 14 | 7 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0283-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 14 | 7 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0284-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 14 | 7 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0285-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 14 | 7 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0286-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 14 | 7 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0287-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 14 | 7 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0288-qc-only-triage-of-incoming-sequencing-data.runbook` | `qc-only-triage-of-incoming-sequencing-data.runbook` | 14 | 7 | REMOVE — dup | variant of qc-only-triage-of-incoming-sequencing-data.runbook |
| `rna-seq/rs-s0289-strandedness-inference-then-quantification.runbook` | `strandedness-inference-then-quantification.runbook` | 13 | 6 | KEEP ★ | best of 9 variants |
| `rna-seq/rs-s0290-strandedness-inference-then-quantification.runbook` | `strandedness-inference-then-quantification.runbook` | 13 | 6 | REMOVE — dup | variant of strandedness-inference-then-quantification.runbook |
| `rna-seq/rs-s0291-strandedness-inference-then-quantification.runbook` | `strandedness-inference-then-quantification.runbook` | 13 | 6 | REMOVE — dup | variant of strandedness-inference-then-quantification.runbook |
| `rna-seq/rs-s0292-strandedness-inference-then-quantification.runbook` | `strandedness-inference-then-quantification.runbook` | 13 | 6 | REMOVE — dup | variant of strandedness-inference-then-quantification.runbook |
| `rna-seq/rs-s0293-strandedness-inference-then-quantification.runbook` | `strandedness-inference-then-quantification.runbook` | 13 | 6 | REMOVE — dup | variant of strandedness-inference-then-quantification.runbook |
| `rna-seq/rs-s0294-strandedness-inference-then-quantification.runbook` | `strandedness-inference-then-quantification.runbook` | 13 | 6 | REMOVE — dup | variant of strandedness-inference-then-quantification.runbook |
| `rna-seq/rs-s0295-strandedness-inference-then-quantification.runbook` | `strandedness-inference-then-quantification.runbook` | 13 | 6 | REMOVE — dup | variant of strandedness-inference-then-quantification.runbook |
| `rna-seq/rs-s0296-strandedness-inference-then-quantification.runbook` | `strandedness-inference-then-quantification.runbook` | 13 | 6 | REMOVE — dup | variant of strandedness-inference-then-quantification.runbook |
| `rna-seq/rs-s0297-strandedness-inference-then-quantification.runbook` | `strandedness-inference-then-quantification.runbook` | 13 | 6 | REMOVE — dup | variant of strandedness-inference-then-quantification.runbook |

## singlecell (15 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `singlecell/sc-l01-full-pipeline.runbook` | `sc-l01-full-pipeline.runbook` | 12 | 11 | KEEP |  |
| `singlecell/sc-m01-clustering.runbook` | `sc-m01-clustering.runbook` | 8 | 7 | KEEP |  |
| `singlecell/sc-s01-qc-plot.runbook` | `qc-plot.runbook` | 4 | 3 | KEEP |  |
| `singlecell/sc-s01-scvi-de.runbook` | `scvi-de.runbook` | 4 | 3 | KEEP |  |
| `singlecell/sc-s02-scvi-label-transfer.runbook` | `scvi-label-transfer.runbook` | 5 | 4 | KEEP |  |
| `singlecell/sc-s0394-rna-velocity-analysis-of-a-differentiating-s.runbook` | `rna-velocity-analysis-of-a-differentiating-s.runbook` | 5 | 4 | REMOVE — dup | variant of rna-velocity-analysis-of-a-differentiating-s.runbook |
| `singlecell/sc-s0395-rna-velocity-analysis-of-a-differentiating-s.runbook` | `rna-velocity-analysis-of-a-differentiating-s.runbook` | 5 | 4 | REMOVE — dup | variant of rna-velocity-analysis-of-a-differentiating-s.runbook |
| `singlecell/sc-s0396-rna-velocity-analysis-of-a-differentiating-s.runbook` | `rna-velocity-analysis-of-a-differentiating-s.runbook` | 5 | 4 | REMOVE — dup | variant of rna-velocity-analysis-of-a-differentiating-s.runbook |
| `singlecell/sc-s0397-rna-velocity-analysis-of-a-differentiating-s.runbook` | `rna-velocity-analysis-of-a-differentiating-s.runbook` | 5 | 4 | REMOVE — dup | variant of rna-velocity-analysis-of-a-differentiating-s.runbook |
| `singlecell/sc-s0398-rna-velocity-analysis-of-a-differentiating-s.runbook` | `rna-velocity-analysis-of-a-differentiating-s.runbook` | 5 | 4 | KEEP ★ | best of 10 variants |
| `singlecell/sc-s0399-rna-velocity-analysis-of-a-differentiating-s.runbook` | `rna-velocity-analysis-of-a-differentiating-s.runbook` | 5 | 4 | REMOVE — dup | variant of rna-velocity-analysis-of-a-differentiating-s.runbook |
| `singlecell/sc-s0400-rna-velocity-analysis-of-a-differentiating-s.runbook` | `rna-velocity-analysis-of-a-differentiating-s.runbook` | 5 | 4 | REMOVE — dup | variant of rna-velocity-analysis-of-a-differentiating-s.runbook |
| `singlecell/sc-s0401-rna-velocity-analysis-of-a-differentiating-s.runbook` | `rna-velocity-analysis-of-a-differentiating-s.runbook` | 5 | 4 | REMOVE — dup | variant of rna-velocity-analysis-of-a-differentiating-s.runbook |
| `singlecell/sc-s0402-rna-velocity-analysis-of-a-differentiating-s.runbook` | `rna-velocity-analysis-of-a-differentiating-s.runbook` | 5 | 4 | REMOVE — dup | variant of rna-velocity-analysis-of-a-differentiating-s.runbook |
| `singlecell/sc-s0403-rna-velocity-analysis-of-a-differentiating-s.runbook` | `rna-velocity-analysis-of-a-differentiating-s.runbook` | 5 | 4 | REMOVE — dup | variant of rna-velocity-analysis-of-a-differentiating-s.runbook |

## smina (3 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `smina/sm-s01-rescore.runbook` | `rescore.runbook` | 3 | 1 | KEEP |  |
| `smina/sm-s02-rescore-minimize-qc.runbook` | `rescore-minimize-qc.runbook` | 7 | 4 | KEEP |  |
| `smina/sm-s03-series-rescore-panel.runbook` | `series-rescore-panel.runbook` | 9 | 5 | KEEP |  |

## spatial (45 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `spatial/sp-m0721-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `sp-m0721-spatial-tissue-analysis-graph-autocorrelatio.runbook` | 7 | 5 | KEEP |  |
| `spatial/sp-m0722-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `sp-m0722-spatial-tissue-analysis-graph-autocorrelatio.runbook` | 7 | 5 | KEEP |  |
| `spatial/sp-m0723-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `sp-m0723-spatial-tissue-analysis-graph-autocorrelatio.runbook` | 7 | 5 | KEEP |  |
| `spatial/sp-m0724-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `sp-m0724-spatial-tissue-analysis-graph-autocorrelatio.runbook` | 7 | 5 | KEEP |  |
| `spatial/sp-m0725-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `sp-m0725-spatial-tissue-analysis-graph-autocorrelatio.runbook` | 7 | 5 | KEEP |  |
| `spatial/sp-s0706-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 5 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0707-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 5 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0708-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 5 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0709-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 5 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0710-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 5 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0711-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 5 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0712-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 5 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0713-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 5 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0714-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 5 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0715-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 5 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0716-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 6 | 3 | KEEP ★ | best of 15 variants |
| `spatial/sp-s0717-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 6 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0718-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 6 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0719-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 6 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0720-spatial-tissue-analysis-graph-autocorrelatio.runbook` | `spatial-tissue-analysis-graph-autocorrelatio.runbook` | 6 | 3 | REMOVE — dup | variant of spatial-tissue-analysis-graph-autocorrelatio.runbook |
| `spatial/sp-s0726-spatial-deconvolution-with-a-single-cell-ref.runbook` | `spatial-deconvolution-with-a-single-cell-ref.runbook` | 5 | 2 | REMOVE — dup | variant of spatial-deconvolution-with-a-single-cell-ref.runbook |
| `spatial/sp-s0727-spatial-deconvolution-with-a-single-cell-ref.runbook` | `spatial-deconvolution-with-a-single-cell-ref.runbook` | 5 | 2 | REMOVE — dup | variant of spatial-deconvolution-with-a-single-cell-ref.runbook |
| `spatial/sp-s0728-spatial-deconvolution-with-a-single-cell-ref.runbook` | `spatial-deconvolution-with-a-single-cell-ref.runbook` | 5 | 2 | REMOVE — dup | variant of spatial-deconvolution-with-a-single-cell-ref.runbook |
| `spatial/sp-s0729-spatial-deconvolution-with-a-single-cell-ref.runbook` | `spatial-deconvolution-with-a-single-cell-ref.runbook` | 5 | 2 | REMOVE — dup | variant of spatial-deconvolution-with-a-single-cell-ref.runbook |
| `spatial/sp-s0730-spatial-deconvolution-with-a-single-cell-ref.runbook` | `spatial-deconvolution-with-a-single-cell-ref.runbook` | 5 | 2 | REMOVE — dup | variant of spatial-deconvolution-with-a-single-cell-ref.runbook |
| `spatial/sp-s0731-spatial-deconvolution-with-a-single-cell-ref.runbook` | `spatial-deconvolution-with-a-single-cell-ref.runbook` | 5 | 2 | KEEP ★ | best of 10 variants |
| `spatial/sp-s0732-spatial-deconvolution-with-a-single-cell-ref.runbook` | `spatial-deconvolution-with-a-single-cell-ref.runbook` | 5 | 2 | REMOVE — dup | variant of spatial-deconvolution-with-a-single-cell-ref.runbook |
| `spatial/sp-s0733-spatial-deconvolution-with-a-single-cell-ref.runbook` | `spatial-deconvolution-with-a-single-cell-ref.runbook` | 5 | 2 | REMOVE — dup | variant of spatial-deconvolution-with-a-single-cell-ref.runbook |
| `spatial/sp-s0734-spatial-deconvolution-with-a-single-cell-ref.runbook` | `spatial-deconvolution-with-a-single-cell-ref.runbook` | 5 | 2 | REMOVE — dup | variant of spatial-deconvolution-with-a-single-cell-ref.runbook |
| `spatial/sp-s0735-spatial-deconvolution-with-a-single-cell-ref.runbook` | `spatial-deconvolution-with-a-single-cell-ref.runbook` | 5 | 2 | REMOVE — dup | variant of spatial-deconvolution-with-a-single-cell-ref.runbook |
| `spatial/sp-s0736-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | KEEP ★ | best of 15 variants |
| `spatial/sp-s0737-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0738-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0739-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0740-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0741-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0742-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0743-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0744-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0745-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0746-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0747-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0748-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0749-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |
| `spatial/sp-s0750-spatial-domain-identification.runbook` | `spatial-domain-identification.runbook` | 4 | 2 | REMOVE — dup | variant of spatial-domain-identification.runbook |

## splicing (8 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `splicing/sp-s0298-knockout-rmats-dpsi.runbook` | `knockout-rmats-dpsi.runbook` | 11 | 5 | KEEP |  |
| `splicing/sp-s0299-tumor-normal-rmats-dpsi.runbook` | `tumor-normal-rmats-dpsi.runbook` | 11 | 5 | KEEP |  |
| `splicing/sp-s0300-knockout-leafcutter-introns.runbook` | `knockout-leafcutter-introns.runbook` | 12 | 4 | KEEP |  |
| `splicing/sp-s0301-tumor-normal-leafcutter-introns.runbook` | `tumor-normal-leafcutter-introns.runbook` | 12 | 4 | KEEP |  |
| `splicing/sp-s0302-knockout-dexseq-exon-usage.runbook` | `knockout-dexseq-exon-usage.runbook` | 3 | 1 | KEEP |  |
| `splicing/sp-s0303-tumor-normal-dexseq-exon-usage.runbook` | `tumor-normal-dexseq-exon-usage.runbook` | 3 | 1 | KEEP |  |
| `splicing/sp-s0304-knockout-suppa2-psi.runbook` | `knockout-suppa2-psi.runbook` | 6 | 3 | KEEP |  |
| `splicing/sp-s0305-tumor-normal-suppa2-psi.runbook` | `tumor-normal-suppa2-psi.runbook` | 6 | 3 | KEEP |  |

## statistics (8 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `statistics/pow-s818-simulation-power-mice-tumor.runbook` | `simulation-power-mice-tumor.runbook` | 2 | 1 | KEEP |  |
| `statistics/pow-s819-simulation-power-rnaseq.runbook` | `simulation-power-rnaseq.runbook` | 2 | 1 | KEEP |  |
| `statistics/pow-s820-closed-form-power-two-sample.runbook` | `closed-form-power-two-sample.runbook` | 2 | 1 | KEEP |  |
| `statistics/pow-s821-closed-form-power-rnaseq.runbook` | `closed-form-power-rnaseq.runbook` | 2 | 1 | KEEP |  |
| `statistics/pow-s822-sensitivity-curve-effect-sizes.runbook` | `sensitivity-curve-effect-sizes.runbook` | 2 | 1 | KEEP |  |
| `statistics/pow-s823-sensitivity-curve-sample-sizes.runbook` | `sensitivity-curve-sample-sizes.runbook` | 2 | 1 | KEEP |  |
| `statistics/pow-s824-mde-completed-mice.runbook` | `mde-completed-mice.runbook` | 2 | 1 | KEEP |  |
| `statistics/pow-s825-mde-completed-rnaseq.runbook` | `mde-completed-rnaseq.runbook` | 2 | 1 | KEEP |  |

## structure (28 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `structure/st-s0205-colabfold-extract-confidence-plots.runbook` | `colabfold-extract-confidence-plots.runbook` | 6 | 3 | REMOVE — dup | variant of colabfold-extract-confidence-plots.runbook |
| `structure/st-s0205-colabfold-predict-confidence.runbook` | `colabfold-predict-confidence.runbook` | 5 | 3 | KEEP |  |
| `structure/st-s0206-colabfold-designed-protein-qc.runbook` | `colabfold-designed-protein-qc.runbook` | 5 | 3 | KEEP |  |
| `structure/st-s0206-colabfold-extract-confidence-plots.runbook` | `colabfold-extract-confidence-plots.runbook` | 6 | 3 | KEEP ★ | best of 2 variants |
| `structure/st-s0207-boltz2-extract-confidence-plots.runbook` | `boltz2-extract-confidence-plots.runbook` | 6 | 3 | REMOVE — dup | variant of boltz2-extract-confidence-plots.runbook |
| `structure/st-s0207-boltz2-predict-confidence.runbook` | `boltz2-predict-confidence.runbook` | 5 | 3 | KEEP |  |
| `structure/st-s0208-boltz2-designed-protein-qc.runbook` | `boltz2-designed-protein-qc.runbook` | 5 | 3 | KEEP |  |
| `structure/st-s0208-boltz2-extract-confidence-plots.runbook` | `boltz2-extract-confidence-plots.runbook` | 6 | 3 | KEEP ★ | best of 2 variants |
| `structure/st-s0209-chai1-extract-pae-domains.runbook` | `chai1-extract-pae-domains.runbook` | 6 | 3 | REMOVE — dup | variant of chai1-extract-pae-domains.runbook |
| `structure/st-s0209-chai1-predict-pae-domains.runbook` | `chai1-predict-pae-domains.runbook` | 5 | 3 | KEEP |  |
| `structure/st-s0210-chai1-designed-pae-domains.runbook` | `chai1-designed-pae-domains.runbook` | 5 | 3 | KEEP |  |
| `structure/st-s0210-chai1-extract-pae-domains.runbook` | `chai1-extract-pae-domains.runbook` | 6 | 3 | KEEP ★ | best of 2 variants |
| `structure/st-s0211-colabfold-pae-foldseek-parse.runbook` | `colabfold-pae-foldseek-parse.runbook` | 8 | 4 | REMOVE — dup | variant of colabfold-pae-foldseek-parse.runbook |
| `structure/st-s0211-predict-pae-foldseek-homologs.runbook` | `predict-pae-foldseek-homologs.runbook` | 8 | 4 | KEEP |  |
| `structure/st-s0212-colabfold-pae-foldseek-parse.runbook` | `colabfold-pae-foldseek-parse.runbook` | 8 | 4 | KEEP ★ | best of 2 variants |
| `structure/st-s0212-designed-predict-pae-foldseek.runbook` | `designed-predict-pae-foldseek.runbook` | 8 | 4 | KEEP |  |
| `structure/st-s0213-foldseek-createdb-search-parse.runbook` | `foldseek-createdb-search-parse.runbook` | 5 | 3 | KEEP ★ | best of 2 variants |
| `structure/st-s0213-foldseek-homology-search.runbook` | `foldseek-homology-search.runbook` | 5 | 3 | KEEP |  |
| `structure/st-s0214-foldseek-createdb-search-parse.runbook` | `foldseek-createdb-search-parse.runbook` | 5 | 3 | REMOVE — dup | variant of foldseek-createdb-search-parse.runbook |
| `structure/st-s0214-foldseek-viral-model-search.runbook` | `foldseek-viral-model-search.runbook` | 5 | 3 | KEEP |  |
| `structure/st-s0215-mmseqs-search-parse.runbook` | `mmseqs-search-parse.runbook` | 4 | 2 | REMOVE — dup | variant of mmseqs-search-parse.runbook |
| `structure/st-s0215-mmseqs-sequence-search.runbook` | `mmseqs-sequence-search.runbook` | 4 | 2 | KEEP |  |
| `structure/st-s0216-mmseqs-search-parse.runbook` | `mmseqs-search-parse.runbook` | 4 | 2 | KEEP ★ | best of 2 variants |
| `structure/st-s0216-mmseqs-viral-model-search.runbook` | `mmseqs-viral-model-search.runbook` | 4 | 2 | KEEP |  |
| `structure/st-s0217-cluster-then-foldseek-search.runbook` | `cluster-then-foldseek-search.runbook` | 5 | 3 | KEEP |  |
| `structure/st-s0217-mmseqs-cluster-foldseek-parse.runbook` | `mmseqs-cluster-foldseek-parse.runbook` | 5 | 3 | KEEP ★ | best of 2 variants |
| `structure/st-s0218-cluster-representatives-foldseek.runbook` | `cluster-representatives-foldseek.runbook` | 5 | 3 | KEEP |  |
| `structure/st-s0218-mmseqs-cluster-foldseek-parse.runbook` | `mmseqs-cluster-foldseek-parse.runbook` | 5 | 3 | REMOVE — dup | variant of mmseqs-cluster-foldseek-parse.runbook |

## synthesis (4 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `synthesis/sy-m0135-batch-retrosynthesis-stock-check.runbook` | `sy-m0135-batch-retrosynthesis-stock-check.runbook` | 6 | 4 | KEEP |  |
| `synthesis/sy-m0136-intermediate-batch-routes-stock.runbook` | `sy-m0136-intermediate-batch-routes-stock.runbook` | 6 | 4 | KEEP |  |
| `synthesis/sy-s0133-kinase-inhibitor-retrosynthesis.runbook` | `kinase-inhibitor-retrosynthesis.runbook` | 7 | 5 | KEEP |  |
| `synthesis/sy-s0134-intermediate-route-avoid-pd.runbook` | `intermediate-route-avoid-pd.runbook` | 7 | 5 | KEEP |  |

## wgs (15 files)

| File | Proposed name | Nodes | Code | Verdict | Note |
|---|---|---|---|---|---|
| `wgs/wg-l01-annotate-variants.runbook` | `wg-l01-annotate-variants.runbook` | 15 | 6 | KEEP |  |
| `wgs/wg-m01-align-bqsr-call-stats.runbook` | `wg-m01-align-bqsr-call-stats.runbook` | 11 | 5 | KEEP |  |
| `wgs/wg-m0496-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0496-somatic-somatic-tumor-normal-variant-calling.runbook` | 15 | 8 | KEEP |  |
| `wgs/wg-m0497-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0497-somatic-somatic-tumor-normal-variant-calling.runbook` | 15 | 8 | KEEP |  |
| `wgs/wg-m0498-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0498-somatic-somatic-tumor-normal-variant-calling.runbook` | 15 | 8 | KEEP |  |
| `wgs/wg-m0499-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0499-somatic-somatic-tumor-normal-variant-calling.runbook` | 15 | 8 | KEEP |  |
| `wgs/wg-m0500-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0500-somatic-somatic-tumor-normal-variant-calling.runbook` | 15 | 8 | KEEP |  |
| `wgs/wg-m0501-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0501-somatic-somatic-tumor-normal-variant-calling.runbook` | 15 | 8 | KEEP |  |
| `wgs/wg-m0502-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0502-somatic-somatic-tumor-normal-variant-calling.runbook` | 17 | 10 | KEEP |  |
| `wgs/wg-m0503-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0503-somatic-somatic-tumor-normal-variant-calling.runbook` | 17 | 10 | KEEP |  |
| `wgs/wg-m0504-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0504-somatic-somatic-tumor-normal-variant-calling.runbook` | 17 | 10 | KEEP |  |
| `wgs/wg-m0505-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0505-somatic-somatic-tumor-normal-variant-calling.runbook` | 17 | 10 | KEEP |  |
| `wgs/wg-m0506-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0506-somatic-somatic-tumor-normal-variant-calling.runbook` | 17 | 10 | KEEP |  |
| `wgs/wg-m0507-somatic-somatic-tumor-normal-variant-calling.runbook` | `wg-m0507-somatic-somatic-tumor-normal-variant-calling.runbook` | 17 | 10 | KEEP |  |
| `wgs/wg-s01-trim-align-qc.runbook` | `trim-align-qc.runbook` | 7 | 3 | KEEP |  |
