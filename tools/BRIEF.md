# Brief for drawing one Dafyn category

You are drawing hand-made SVG icons for Dafyn, an original icon set in /home/mark/Projects/Dafyn.

1. Read /home/mark/Projects/Dafyn/STYLE.md (the rules), /home/mark/Projects/Dafyn/src/icons/navigation.json (finished reference icons that set the look; the first 10 are the canonical ones) and look at the image /home/mark/Projects/Dafyn/previews/navigation.png. The look: chunky rounded shapes that fill the 24px frame (draw inside 2–22), soft squircle corners, a 2px round line, and three styles per icon (line; solid with details cut out; duo two-tone), all built from the layers body / lines / cuts / over / overFill.
2. Create /home/mark/Projects/Dafyn/src/icons/<category>.json with exactly the 50 names, in order, from your category's list in /home/mark/Projects/Dafyn/tools/plan.json (or tools/plan2.json for the second batch). Format: {"category": "<category>", "icons": [ ... ]}.
3. Draw every icon by hand: original shapes in this style. Do not copy any other icon library's path data. Each icon must read clearly at 24px, with at most 3–4 inner details. Its solid and duo versions must show the same subject as the line version. Open strokes with no natural fill (a plain arrow, a hand-held tool's thin parts) go in `over`, and the solid gets a meaningful filled `body` (the arrow head, the tool's grip or head, a container), never a tiny dot.
4. Check, repeatedly, until it is right:

       python3 -I /home/mark/Projects/Dafyn/tools/sheet.py /home/mark/Projects/Dafyn/src/icons/<category>.json

   It prints problems and writes /home/mark/Projects/Dafyn/previews/<category>.png. Open the PNG with your Read tool and look at every icon. Fix anything broken, lopsided, too small in its frame, blobby at 24px, or where solid/duo don't match line. Do at least two full review passes after your first draft. Work in chunks (write ~10 icons, render, look, continue) rather than all 50 blind.
5. Keep every helper script you write in your OWN folder, /tmp/claude-1000/s/927899239881/scratchpad/agents2/<category>/, never in the scratchpad root: other agents run at the same time and share that root.
6. Write ONLY your category's JSON file (and its preview PNG via the script). Do not edit other files, do not run tools/build.py, do not use git.
7. Finish with: the icon count, "0 problems" from the script, and a one-line list of any icons you are still unsure about.
