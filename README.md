# Where I'd rather be

A bouquet of videos. Each flower plays a short silent loop; tapping it opens the full clip with sound.

## Put it online with GitHub Pages

1. On github.com, create a new repository (this is the folder that holds the site). Pick a name that does not give the gift away.
2. Choose **Add file > Upload files** and drag in everything from this folder, including the `media` folder. `index.html` must sit at the top level, because that is the page GitHub opens first.
3. Press **Commit changes**. This saves the files.
4. Go to **Settings > Pages**. Under "Branch", pick `main` and `/ (root)`, then **Save**. This tells GitHub to serve the files as a website.
5. After a minute or two the link appears on that page: `https://YOUR-USERNAME.github.io/REPO-NAME/`

Put that link on the NFC tag. It stays the same whenever you change the content.

## Privacy

Anyone who has the link can open the site. If the repository is public, anyone who finds it can also download the clips. The page asks search engines not to list it, but that is a request, not a lock.

## Change the words or add a memory

Only `memories.js` needs editing. The opening line, the middle words and a note for each clip are all there.

To add a memory, upload its files to `media`, then copy a line in `memories.js` and change the file names. For a photo, leave out `loop`:

    { flower: "media/16.jpg", full: "media/16-full.jpg", note: "Your words" },

Videos should be `.mp4` (H.264). iPhone `.mov` files may not play on every phone, so convert them first.

## Files

- `index.html`: the page
- `style.css`: colours and sizes
- `bouquet.js`: draws the bouquet and runs the videos
- `memories.js`: your words and list of clips
- `font.woff2`, `font-license.txt`: the lettering and its licence
- `media/`: the clips and pictures
