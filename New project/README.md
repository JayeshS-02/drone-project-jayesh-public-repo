# Drone Photo Show

Turn a photo into an animated drone light show. The Python program starts with a swirling swarm, forms a sphere, and then arranges the lights into the photo.

The repository includes `public/drone-photo.jpg` as a sample. The show uses 7,000 lights by default.

## Requirements

- Python 3.10 or newer
- Windows, macOS, or Linux
- A screen that can open a graphical window for live playback

## Run on Windows

1. Install Python from [python.org](https://www.python.org/downloads/). During setup, select **Add Python to PATH**.
2. Install Git, then open PowerShell in the folder where you want the project.
3. Clone the repository and enter its folder:

   ```powershell
   git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   cd YOUR-REPOSITORY
   ```

   Replace the URL and folder name with the ones shown on your GitHub repository page.

4. Create and activate a virtual environment, then install the packages:

   ```powershell
   py -m venv .venv
   .\.venv\Scripts\Activate.ps1
   py -m pip install -r requirements.txt
   ```

5. Run the included sample photo:

   ```powershell
   py drone_show.py --photo public/drone-photo.jpg
   ```

   If the `py` command is unavailable, use `python` in its place.

## Run on macOS or Linux

Install Python 3.10 or newer and Git, then open Terminal and run:

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements.txt
python3 drone_show.py --photo public/drone-photo.jpg
```

## Use a different photo

Put a JPG, PNG, or other supported image anywhere on the computer, then pass its path:

```powershell
py drone_show.py --photo "C:\Users\YourName\Pictures\my-photo.jpg"
```

You can also add the photo to `public` and use its path, for example `--photo public/my-photo.jpg`.

## Controls

- **Space**: pause or resume
- **R**: restart
- **F**: toggle fullscreen
- **S**: save a screenshot
- **Esc**: exit

## Useful options

Change the light count:

```powershell
py drone_show.py --photo public/drone-photo.jpg --drones 7000
```

Export a video instead of opening the live show:

```powershell
py drone_show.py --photo public/drone-photo.jpg --export show.mp4
```

The project includes `imageio-ffmpeg` for video export. See all options with:

```powershell
py drone_show.py --help
```
