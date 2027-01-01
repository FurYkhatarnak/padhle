# Padhle

[![Checks](https://github.com/FurYkhatarnak/padhle/actions/workflows/ci.yml/badge.svg)](https://github.com/FurYkhatarnak/padhle/actions/workflows/ci.yml) · [v1.0.0](https://github.com/FurYkhatarnak/padhle/releases/tag/v1.0.0) · [Changelog](CHANGELOG.md)

A mobile-friendly revision site for RTU B.Tech Information Technology students preparing for fifth-semester exams. Browse subject notes, review solved questions and use diagrams to revise concepts.

## Try it locally

Open [index.html](index.html) in a browser, or serve the directory with Python.

~~~sh
python -m http.server 8000 --bind 127.0.0.1
~~~

Choose your exam date in the sidebar. The timer counts down to 9 AM India time on the selected day. Clear the date to return to the clock.

Visit [localhost:8000](http://localhost:8000). No package installation or build step is required.

## Editing study material

The page keeps markup, styles, question data and interaction logic in one file. Search for the existing subject or question heading in `index.html` and follow the adjacent structure. Check answers against the current syllabus before publishing changes.

For a quick check, open a subject, expand an answer and inspect its diagrams on a narrow screen. Reload the page and check the browser console for errors.
