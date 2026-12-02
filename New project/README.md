# Drone Photo Show

This project contains the original Python drone show and a website that plays
its rendered video. The default photo is `public/drone-photo.jpg`.

## Run the Python show

Install the required packages:

```bash
python -m pip install -r requirements.txt
```

Run the show:

```bash
python drone_show.py --photo public/drone-photo.jpg
```

The original Python program uses 7,000 drones by default. Press **Space** to
pause, **R** to restart, **F** to toggle fullscreen, **S** to save a screenshot,
and **Esc** to exit.

To render a video for the website:

```bash
python drone_show.py --photo public/drone-photo.jpg --export public/drone-show-share.mp4
```

The home page plays `public/drone-show-share.mp4`. After replacing the photo or
rerendering the video, commit the updated photo/video to GitHub for Vercel to
publish it.

## Run the website locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The optional `/drone-show` page is a separate
browser-based animation; the home page plays the video rendered by Python.
