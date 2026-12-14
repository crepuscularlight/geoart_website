# GeoART project website

Open `index.html` in a browser. This is a standalone static site: no build step, dependencies, or backend are required. To host it, upload `index.html` and the `static/` directory together.

The page follows `../confctrl_website` and presents GeoART for 3DV 2027, with authors, paper links, an introduction video, a method overview, qualitative results, video comparisons, and a copyable arXiv BibTeX citation.

## Assets

The supplied material comes from `D:/paper_writing/self_refine`:

- Figures: `pdf/teaser.pdf`, `pdf/method.pdf`, and `pdf/baseline_comparison.pdf`, rendered as cropped WebP images. Click a figure on the page to open its full-resolution image.
- Introduction: `video_template.mp4`, compressed to 720p H.264/AAC with streaming metadata at the start of the file. The website copy is about 17 MB; the source is unchanged.
- Standard sampling: `video_material/norm/inference_video_036.mp4`.
- Self-refinement: `video_material/self refine/inference_video_036.mp4`.
- GeoART: `video_material/Ours/inference_video_036.mp4`.

Use Play all and Restart all to compare the three result clips. Each video also has its own controls.

## Verification

`validation.json` records browser checks of image loading, section anchors, video decoding, comparison controls, and both citation-copy paths. Desktop and mobile layouts were checked at widths of 1440, 768, 390, and 320 pixels. Temporary preparation files and screenshots are in the ignored `tmp/` directory.
