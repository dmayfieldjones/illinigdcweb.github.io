# images

**Homepage note:** The index may load **Unsplash CDN** URLs directly (brindle, fawn, and face-crop variety are scarce as local files). You can `curl` those URLs into **`placeholders/`** and switch `src` back to `images/placeholders/...` for fully offline hosting.

**Use only AKC-recognized colors and patterns** (black, fawn, brindle, blue, harlequin, mantle)—not non-standard merle marketing colors. Unsplash search mislabels breeds and colors; **spot-check** every image. Ring photos: use your own Illini files when possible.

When replacing a `<div class="photo warm-1" data-caption="…">` placeholder in HTML, use:

```html
<div class="photo warm-1">
  <img src="images/your-photo.jpg" alt="Descriptive alt text" />
</div>
```

Existing CSS sizes the frame; `img` uses `object-fit: cover`.
