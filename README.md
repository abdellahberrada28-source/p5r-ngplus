# P5R New Game+ converter

A single HTML page that marks a Persona 5 Royal PC (Steam) save as Clear Data, so the game can start New Game+ from it.

**Experimental:** the conversion passes file-level tests, but it has not been confirmed in game.

## Use

1. Close the game and back up your whole `DATA01` folder. Saves are in `%APPDATA%\SEGA\P5R\Steam\<your id>\savedata`.
2. Open https://abdellahberrada28-source.github.io/p5r-ngplus/ (or `index.html` from a download) in Edge or Chrome.
3. Drop `DATA.DAT` on it.
4. Replace the old `DATA.DAT` with the downloaded one and load that slot.

Everything runs in your browser. Nothing is uploaded.

## Test

    node test.js path/to/DATA.DAT

Needs a normal (not Clear Data) save. The file is only read.

## Credits

Save format from [fiber-saveutil](https://github.com/zarroboogs/fiber-saveutil), [p3r-save-editor](https://github.com/Luckyseer/p3r-save-editor) and [change-of-heart](https://github.com/j0nnyDiGITAL/change-of-heart).

Not affiliated with Atlus or SEGA.
