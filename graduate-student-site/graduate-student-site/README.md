# Graduate student website starter

A no-build GitHub Pages website with a biography, research-interest cards, and interactive WebGL2/GLSL canvases.

## 1. Personalize the site

Edit `index.html` and replace:

- `Your Name`, `YN`, department, program, institution, location
- biography and research text
- email address and GitHub username
- the GitHub link and portrait placeholder

To add a portrait, put an image in `assets/` and replace the `portrait-placeholder` div with:

```html
<img class="portrait" src="assets/portrait.jpg" alt="Portrait of Your Name">
```

Add this rule to `assets/css/styles.css`:

```css
.portrait { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 12px; }
```

To add a CV later, put it at `assets/cv.pdf` and add a link such as `<a href="assets/cv.pdf">Download CV</a>`.

## 2. Preview locally

Because the JavaScript loads shader files with `fetch()`, opening `index.html` directly as a `file://` URL may fail. Start a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## 3. Publish with GitHub Pages

For a personal site, create a repository named exactly:

```text
YOUR-USERNAME.github.io
```

Copy these files into it, then run:

```bash
git init
git add .
git commit -m "Create graduate student website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
git push -u origin main
```

On GitHub, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

Your site will appear at `https://YOUR-USERNAME.github.io/` after GitHub finishes deploying it.

## 4. Add another GLSL visualization

1. Duplicate one file in `shaders/` and edit the fragment shader.
2. Keep these inputs and output in the shader:

```glsl
#version 300 es
precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
out vec4 outColor;
```

3. Duplicate a `.simulation-card` block in `index.html`.
4. Change the canvas path, title, description, and source link:

```html
<canvas class="shader-canvas" data-shader="shaders/my-simulation.frag"></canvas>
```

The shader runner automatically supplies:

- `u_time`: seconds since the canvas started
- `u_resolution`: canvas size in physical pixels
- `u_mouse`: normalized pointer position from 0 to 1

## Notes

- This is a static website. There is no database or server-side upload form; you publish changes by committing files to GitHub.
- Do not commit private data, unpublished confidential results, API keys, or credentials.
- WebGL2 is broadly supported, but visitors with disabled or unavailable WebGL2 will see an error message instead of the simulation.
