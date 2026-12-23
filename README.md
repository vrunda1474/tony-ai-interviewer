# Tony · Interview practice studio

Practise eight HR or technical questions tailored to a résumé and job description. Tony reads questions aloud in supported browsers, accepts typed answers and produces a printable practice report.

[View the Jupyter notebook](Tony-Interview-Studio.ipynb)

| Welcome | Technical interview | Sample report |
| :---: | :---: | :---: |
| ![Name entry and animated orb](screenshots/Welcome.png) | ![A data analyst question about debugging a project](screenshots/Interview.png) | ![Sample checklist score and practice suggestions](screenshots/Report.png) |

## Run locally

1. Download the notebook and open it in Jupyter Notebook or JupyterLab on your computer with a Python 3 kernel.
2. Choose **Run All** and click **Open Tony** below the last code cell. Keep the kernel running.
3. Enter the role, company and job description. Paste résumé text or select a PDF, DOCX or TXT file up to 5 MB.
4. Choose **HR** or **Technical**. Answer or skip each question, then use **Print / Save PDF** to keep your report.

Run `stop_tony()` in a new cell when you finish. GitHub previews the code. The interactive app runs locally.

## How Tony works

- Python serves the app on the local computer. JavaScript reads documents and selects questions from HR, Data Analyst, Data Scientist and Developer question banks.
- Each answer earns points for matching checklist cues and providing detail. The report shows the average and two topics to practise. Matching keywords can miss sound answers or reward incorrect ones, so use the score as a practice prompt.
- PDF.js and fflate are bundled with their licences in the notebook. No external AI API key is required.

## Notebook guide

| Cells | What to edit |
| --- | --- |
| 1–4 | Document readers, HTML and styling |
| 5–9 | Skills, tasks and question banks |
| 10–13 | Voice, résumé parsing, scoring and question selection |
| 14–16 | Interview flow, feedback and animation |
| 17–19 | Assembly, local server and launch |

Created by [Vrunda Lombar](https://github.com/vrunda1474).
