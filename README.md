# Projects
## [Case Study: job-radar](job-radar/)

A data pipeline that collects job ads from Germany's federal employment agency and ranks them against a personal profile. **dbt** models turn raw API data into a tested corpus in **DuckDB**, **Dagster** orchestrates the steps, and full-text **retrieval** (BM25) finds the best matches.

Work in progress: semantic ranking with embeddings and a daily email are next.

[![Data flow of job-radar from Bronze, Silver and Gold tables to an email digest](assets/img/job-radar-teaser.png)](job-radar/)

[Read the case study](job-radar/) or [browse the code](https://github.com/moritz-podiebrad/job-radar).

## [Case Study: CRM Clustering](https://github.com/moritz-podiebrad/CRM-Clustering)

Developed a clustering model using real customer data to segment
fitness customers and derive actionable CRM insights. Project in cooperation with [Franziska Reiher](https://github.com/franziska-reiher).

This project focused on clustering existing customers of a fitness e-commerce company using the **Fitness-Risk-Score** as the key feature. The feature engineering process involved combining customer attributes like age, BMI, smoking status, and children to create an interpretable metric. This transformation enabled meaningful clustering and provided actionable insights for targeted strategies. This work highlights the importance of feature engineering in deriving valuable insights and improving model effectiveness.

![Box plot: the Fitness-Risk-Score rises from cluster 1 to cluster 4](assets/img/FRS_boxplot.png)
![Violin plots of age, children, BMI and expenses for the four customer clusters](assets/img/violinplots_2.png)
