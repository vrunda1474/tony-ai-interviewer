<h1 align="center">Tony · Interview practice studio</h1>

<p align="center">
  <img alt="Python" src="https://img.shields.io/badge/Python-3776AB?logo=python&amp;logoColor=white">
  <img alt="Jupyter" src="https://img.shields.io/badge/Jupyter-B34912?logo=jupyter&amp;logoColor=white">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-C2410C?logo=html5&amp;logoColor=white">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?logo=css&amp;logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&amp;logoColor=black">
</p>

Practise eight HR or technical questions tailored to a résumé and job description. Tony reads questions aloud in supported browsers, accepts typed answers and produces a printable practice report.

[Browse the source](src/) · [Open the notebook](Tony-Interview-Studio.ipynb) · [Run locally](#run-locally)

## Screenshots

| Welcome | Technical interview | Sample report |
| :---: | :---: | :---: |
| ![Name entry and animated orb](screenshots/Welcome.png) | ![A data analyst question about debugging a project](screenshots/Interview.png) | ![Sample checklist score and practice suggestions](screenshots/Report.png) |

## Key features

- **Role-specific questions** — Choose HR or practise technical questions for data analyst, data scientist and developer roles.
- **Résumé matching** — Tony looks for skills shared by the résumé and job description and uses them in question templates.
- **Repeat practice** — Question sets rotate across sessions in the same browser. Replay a spoken question or skip it.
- **Feedback** — Review each answer, check which points you covered and save the report as a PDF.

## Run locally

### Python

Download and extract the repository or clone it with Git. In the folder containing [app.py](app.py), run the following command with Python 3.

```bash
python app.py
```

Open the link printed in your terminal. Keep the terminal open while you practise and press **Ctrl+C** to stop. The server uses Python’s standard library.

### Jupyter

1. Download the notebook and open it in Jupyter Notebook or JupyterLab on your computer with a Python 3 kernel.
2. Choose **Run All** and click **Open Tony** below the last code cell. Keep the kernel running.

Run `stop_tony()` in a new cell to stop the server. The notebook is self-contained. Changes to the separate source files only affect the Python launch option.

### Start a session

Enter your role, company and job description. Paste résumé text or choose a PDF, DOCX or TXT file up to 5 MB. Choose **HR** or **Technical** and answer or skip each question. Select **Print / Save PDF** to keep the report.

## How Tony works

- Python serves the app on the local computer. JavaScript reads documents and selects questions from HR, Data Analyst, Data Scientist and Developer question banks.
- Each answer earns points for matching checklist cues and providing detail. The report shows the average and two topics to practise. Matching keywords can miss sound answers or reward incorrect ones, so use the score as a practice prompt.
- PDF.js and fflate are bundled with their licences in the notebook and [src/vendor](src/vendor/). No external AI API key is required.

## Source files

| File | Purpose |
| --- | --- |
| [app.py](app.py) | Starts the local Python server |
| [index.html](src/index.html) | Defines the profile, interview and report screens |
| [style.css](src/style.css) | Controls layout, colour and typography |
| [questions.js](src/questions.js) | Stores question templates, skill names and scoring criteria |
| [interview.js](src/interview.js) | Reads documents, selects questions, plays voice prompts and calculates feedback |

## Notebook guide

| Cells | What to edit |
| --- | --- |
| 1–4 | Document readers, HTML and styling |
| 5–9 | Skills, tasks and question banks |
| 10–13 | Voice, résumé parsing, scoring and question selection |
| 14–16 | Interview flow, feedback and animation |
| 17–19 | Assembly, local server and launch |

## What I learned

I learned how to run document parsing in the browser and use a small Python server to deliver the application. Separating the question bank from the interview logic made it easier to review the prompts and their scoring criteria together. Testing the feedback also showed me how easily a keyword checklist can miss a correct answer phrased in a different way.

Created by [Vrunda Lombar](https://github.com/vrunda1474).
