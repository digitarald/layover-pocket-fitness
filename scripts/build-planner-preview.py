"""Build the optional planner review entry using the production workout shell."""
from pathlib import Path

dist = Path(__file__).resolve().parents[1] / "dist"
shell = (dist / "index.html").read_text()
preview = shell.replace("<head>", '<head><base href="../../">', 1).replace(
    "</head>",
    '<link rel="stylesheet" href="design/planners/planners.css">'
    '<script defer src="design/planners/planners.js"></script></head>',
    1,
)
(dist / "design/planners/index.html").write_text(preview)
