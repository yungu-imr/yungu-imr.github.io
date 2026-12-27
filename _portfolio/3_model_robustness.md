---
title: "Model Robustness"
collection: portfolio
permalink: /portfolio/model-robustness/
redirect_from: /portfolio/3_diagnosis/
excerpt: >-
  Scanners, endoscopes, and patient populations vary across hospitals.
  To deploy models reliably in surgery and medical imaging, we study model confidence,
  test-time adaptation (TTA), and transferability estimation.
research_figure: robustness-figure.html
---

{{ page.excerpt }}

{% include {{ page.research_figure }} %}

## Related Papers

### Model confidence

DualRead estimates confidence from a model's internal states before and after it answers a question. In [one example](https://arxiv.org/pdf/2609.06419#page=7), the model says the spleen is not visible in either of two scans. DualRead assigns 99.1% confidence to the correct answer and 26.2% to the incorrect one.

{% include research-papers.html ids="dualread" %}

### Test-time adaptation

R2Nav compares each endoscopic frame with virtual views generated from a preoperative CT scan. A weak match triggers an update to the image translation model during navigation. ECFR uses prediction uncertainty and consistency to guide updates to medical foundation models. PASS adapts segmentation models to changes in image appearance and anatomy.

{% include research-papers.html ids="ecfr r2nav pass" %}

### Transferability estimation

Which pretrained model should we choose for a new imaging task? In our work on AC-Norm, we use correlations between feature channels to estimate transferability before full fine-tuning. The plot compares these AC-Corr estimates with the lung nodule segmentation scores of seven models. SR-LoRA uses pretrained weights to decide how many parameters to tune in each layer when data are scarce.

{% include research-papers.html ids="ac-norm sr-lora" %}
