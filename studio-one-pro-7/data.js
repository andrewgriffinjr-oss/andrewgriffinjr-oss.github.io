// Studio One Pro 7 Interactive Training Hub — structured content data
window.STUDIO_ONE_DATA = {
  "chapters": [
    {
      "num": 1,
      "title": "Setup & Configuration",
      "pages": "pp. 2–6",
      "intro": [
        {
          "type": "p",
          "text": "Before you record a note, Studio One Pro 7 needs to know where sound comes in, where it goes out, and which controllers may play its instruments. Get those choices right once and most “why is there no sound?” problems disappear. Shortcuts use Windows keys; on a Mac, substitute Command for Ctrl in most cases."
        }
      ],
      "sections": [
        {
          "id": "ch1-s1",
          "num": "1.1",
          "title": "Choose your audio device",
          "blocks": [
            {
              "type": "p",
              "text": "An audio interface is the best option for a microphone or guitar: proper inputs, headphone monitoring, and far less delay than built-in sound. Connect it before launching Studio One, and install the manufacturer's driver first when one is offered."
            },
            {
              "type": "ol",
              "items": [
                "On the Start Page, click the audio device shown near the bottom to open audio setup. In the Audio Device tab, select your interface rather than Windows Audio.",
                "Set the sample rate you intend to use — 44.1 or 48 kHz are sensible defaults.",
                "Set the block size (buffer size). Smaller values reduce monitoring delay but load the computer more. Start at 128 or 256 samples for recording; raise it to 512 or 1024 when mixing with many plug-ins.",
                "Turn on Release audio device in background if a browser or tutorial video should make sound while Studio One is open. Studio One reclaims the device when you return.",
                "Click OK, open a song, and confirm playback reaches your speakers or headphones."
              ]
            }
          ]
        },
        {
          "id": "ch1-s2",
          "num": "1.2",
          "title": "Working with Windows Audio",
          "blocks": [
            {
              "type": "p",
              "text": "No interface yet, or travelling with only a laptop? Windows Audio will get you started, including with a USB microphone, if you accept more monitoring delay."
            },
            {
              "type": "ol",
              "items": [
                "On the Start Page, click the audio device field and choose Windows Audio. Click Control Panel for the Windows Audio settings.",
                "Lower the latency slider as far as your computer allows without crackles. The right value depends on the machine, so experiment.",
                "Try Exclusive Mode for lower delay still, remembering other applications may then be unable to share the device.",
                "Tick the playback device you listen through, and under recording devices tick your USB microphone or the built-in microphone array. Unticking devices you never use keeps input menus short.",
                "Close the panel and click OK. Manage Audio Devices is only needed for Windows' own sound settings."
              ]
            }
          ]
        },
        {
          "id": "ch1-s3",
          "num": "1.3",
          "title": "Audio I/O Setup: name your connections",
          "blocks": [
            {
              "type": "p",
              "text": "Selecting a device is not the same as naming its connections. Audio I/O Setup maps physical sockets to the named inputs and outputs you pick inside a song."
            },
            {
              "type": "ol",
              "items": [
                "In a song, click an audio track's input field and choose Audio I/O Setup at the bottom of the menu (or use Song > Song Setup).",
                "On the Inputs tab, physical inputs run across the top and Studio One's named inputs down the side. A dot at an intersection connects them. Click Add (Mono) for each microphone or instrument input and place the dot under the correct physical input.",
                "Click Add (Stereo) for a stereo source such as a hardware synth; the pair should sit diagonally across two adjacent inputs.",
                "Rename inputs to match reality — “Vocal Mic” beats Input 1 once a session has eight inputs.",
                "Check the Outputs tab the same way. Most home setups need one stereo pair, usually Main.",
                "Click Apply, then OK. If a track goes silent after editing this matrix, you probably removed the dot that fed it."
              ]
            }
          ]
        },
        {
          "id": "ch1-s4",
          "num": "1.4",
          "title": "Audio routing inside a song",
          "blocks": [
            {
              "type": "p",
              "text": "Routing a track is a two-ended decision: which input feeds it, and where its output goes. The same controls appear in the track header, the Inspector (toggle with the i button), and the Mix Console channel, and they stay in sync."
            },
            {
              "type": "ol",
              "items": [
                "Press T for Add Tracks, choose Audio, set Mono for a single microphone, and click OK.",
                "Click the track's input field and choose the input your source is plugged into. Leave the output on Main for ordinary recording.",
                "To group channels — layered guitars, say — right-click empty Mix Console space and add a bus. Add Bus for Selected Channels reroutes the selected channels automatically; plain Add Bus Channel leaves you to point each channel's output at it.",
                "The small dashes atop a bus or effects channel show what feeds it; click them to jump to a source channel in a large song.",
                "For shared reverb, drag the effect from the Browser onto a channel's Sends area. Studio One creates an effects channel, loads the effect, and routes a send to it in one move. The send knob controls how much of the channel goes to the reverb; the dry signal still travels to Main.",
                "Add the same reverb elsewhere via the + in that channel's Sends area. Remove a send from its header arrow; remove a bus or effects channel by right-clicking it, and its channels fall back to Main."
              ]
            }
          ]
        },
        {
          "id": "ch1-s5",
          "num": "1.5",
          "title": "Set up a MIDI keyboard",
          "blocks": [
            {
              "type": "p",
              "text": "MIDI carries performance information — which note, how hard, when it stops — not sound. A keyboard must be registered as an external device before it can play a virtual instrument."
            },
            {
              "type": "ol",
              "items": [
                "Connect the keyboard by USB. Basic keyboards need no extra driver; controllers with faders and transport buttons may have manufacturer software, so check the maker's site first.",
                "Press Ctrl+, (comma) for Options and go to External Devices.",
                "Click Add. A manufacturer preset that exactly matches your model may work, but an older preset for a newer keyboard can leave knobs half-working. New Keyboard is the dependable choice for playing notes. Name the manufacturer and model, leave All MIDI channels selected, and under Receive From choose your keyboard.",
                "Click OK twice, select an instrument track, and play.",
                "Watch the MIDI indicator in the transport: its incoming arrow should light with every key press. If not, the problem is before Studio One — cable, port, or the operating system not seeing the device.",
                "Click the word MIDI in the transport for the MIDI Monitor when you need detail: note on/off, note name, channel, and sending device."
              ]
            }
          ]
        },
        {
          "id": "ch1-s6",
          "num": "1.6",
          "title": "MIDI routing on an instrument track",
          "blocks": [
            {
              "type": "p",
              "text": "Two fields decide where MIDI goes: the upper is the destination instrument, the lower is the source Studio One listens to."
            },
            {
              "type": "ol",
              "items": [
                "Drag an instrument from the Browser into the arrangement; the new instrument track already points at it.",
                "Leave the source on All Inputs while learning. Any controller — and the computer-keyboard instrument opened with Caps Lock — can then play the selected track.",
                "Choose a specific controller only when one device alone should play that track. A classic trap is setting this to a hardware keyboard, then wondering why the Caps Lock keyboard is silent. If notes arrive but nothing sounds, check the destination has not been set to None and that the track is selected and armed or monitoring.",
                "Multi-timbral instruments offer extra input choices in their window header for addressing several sounds in one plug-in. Leave those until you actually load several sounds. An instrument can also be played directly from that header with no track at all — handy for auditioning, but a track is what records you."
              ]
            }
          ]
        },
        {
          "id": "ch1-s7",
          "num": "1.7",
          "title": "Example: Akai MPK Mini MK3 knobs and pads",
          "blocks": [
            {
              "type": "p",
              "text": "The MPK Mini MK3 shows why manual setup can beat a preset: with the older built-in preset the keys play, but the encoders may move nothing, with no MIDI Learn button to fix them."
            },
            {
              "type": "ol",
              "items": [
                "Add it as a New Keyboard (section 1.5) so keys and pads play instruments.",
                "In External Devices, select it and open its edit/setup window.",
                "Use MIDI Learn there, turning each encoder in turn so Studio One captures it. Repeat for the pads in both banks.",
                "Label controls meaningfully — bank A pads 1–8, bank B pads 1–8 — rather than leaving raw controller numbers. Close the editor, click a parameter such as filter cutoff, then move the knob that should own it, using the assignment controls at the top of the song window.",
                "If assignments refuse to stick, check the focus-device selector shows your MPK Mini highlighted; otherwise Studio One thinks you are assigning a different controller."
              ]
            }
          ]
        },
        {
          "id": "ch1-s8",
          "num": "1.8",
          "title": "Settings worth changing now",
          "blocks": [
            {
              "type": "p",
              "text": "Open Ctrl+, and work through this short list; each item prevents a specific future headache."
            },
            {
              "type": "ol",
              "items": [
                "Locations: enable being asked about copying external files when saving. Downloaded samples then travel inside the song folder, so moving it later causes no missing-file warnings.",
                "External Devices: consider turning off the unavailable-device notification at startup if your keyboard is often unplugged, or Studio One may pause during launch to report it missing.",
                "New Song dialogue: check Stretch Audio Files to Tempo. On, imported files with tempo data stretch to the song tempo — useful for loops, surprising for a finished recording. It can also be turned off per track in the Inspector.",
                "Customization: right-click the toolbar, transport, Browser tabs, or Inspector and choose Customize. Presets run from Complete to Minimal; hide what you do not use yet and save your own preset. A calmer screen is easier to learn on. Event appearance (Options > Advanced): show event names and let grid lines show through events while learning.",
                "Colours: click a track's colour strip for the palette; the small arrow offers presets and a colour wheel. One colour per instrument family pays off quickly."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "Ctrl+, Options · T Add Tracks · Caps Lock computer-keyboard instrument",
        "Shift+E enlarge selected track · , return playhead to song start",
        "Block size 128–256 to record, 512–1024 to mix; Release audio device in background on if you switch to videos"
      ],
      "exercise": "Choose your interface (or Windows Audio plus a USB mic), name its inputs, add a mono track for your microphone, and record ten seconds of speech. Then register your keyboard, drag in an instrument, and play a few notes, confirming the MIDI arrow lights. Enable the copy-external-files prompt and save.",
      "closingNote": "",
      "videoIds": [
        "4cmTaC1UQwA",
        "R3dqofKVuYM",
        "DpS4384GVag",
        "V425fl3Gges",
        "zJosTmmJKZQ",
        "-lLUZb7Npqg"
      ]
    },
    {
      "num": 2,
      "title": "Interface & Navigation",
      "pages": "pp. 7–10",
      "intro": [
        {
          "type": "p",
          "text": "Studio One's song page looks busy at first because almost everything lives in one window: tracks in the middle, details on the left, instruments and files on the right, mixing and editing along the bottom, and transport controls underneath it all. The good news is that these areas open and close independently, so you can work with only what a task needs. This chapter maps the window, then covers the transport, loops, the Browser, and the two behaviours that confuse beginners most — the smart Arrow tool and auto-scroll."
        }
      ],
      "sections": [
        {
          "id": "ch2-s1",
          "num": "2.1",
          "title": "The Start Page",
          "blocks": [
            {
              "type": "p",
              "text": "Every launch begins here, and it is more than a splash screen."
            },
            {
              "type": "ol",
              "items": [
                "New opens the dialogue for a new song, project, or show. For ordinary recording choose the record-and-mix option.",
                "Open goes to your songs folder (set under Options > Locations, by default inside Documents > Studio One). Recent songs are listed on the Start Page itself.",
                "Pin songs you return to often: hover at the left of a recent entry and click the pin. Pinned songs collect under a disclosure arrow at the top. Use the search field when the list grows long.",
                "Right-click a recent song for useful rescue options, including opening it with plug-ins disabled. If a song crashes on load because of one bad third-party plug-in, open it that way, remove the offender, and save.",
                "The audio device and external-device controls at the bottom are shortcuts into the setup from Chapter 1, so you can fix routing before opening a song.",
                "Inside a song, the house icon at top left returns you here without closing the song; the page icon beside it switches between open songs and the project page."
              ]
            }
          ]
        },
        {
          "id": "ch2-s2",
          "num": "2.2",
          "title": "The song page at a glance",
          "blocks": [
            {
              "type": "ol",
              "items": [
                "Arrange view (centre): tracks run down the left, time runs left to right, and your audio events and MIDI parts sit on the grid. This is home base.",
                "Inspector (left, i button): details and controls for the selected track, event, or part — input and output routing, gain, tempo and transpose options for audio, and more.",
                "Browser (right): instruments, effects, loops, files, and your library. Drag items from here into the arrangement or onto a channel.",
                "Edit view (bottom): double-click an event or part and its editor opens here — piano-style note editing for MIDI, waveform editing for audio. Click Edit to show or hide it.",
                "Mix Console (bottom, Mix button): channel strips with faders, pan, inserts, and sends. Drag its top border to give it more height.",
                "Transport (very bottom): play, record, loop, metronome, tempo, time signature, and status meters. Press Shift+F for full screen when you want every pixel for the arrangement."
              ]
            }
          ]
        },
        {
          "id": "ch2-s3",
          "num": "2.3",
          "title": "Make the window yours",
          "blocks": [
            {
              "type": "p",
              "text": "Right-click the toolbar, a Browser tab, the transport, or the Inspector and choose Customize. Presets from Complete to Minimal control how much is shown; tick individual items and save your own preset. Hiding features you do not use yet means fewer wrong clicks, and nothing is deleted. Likewise, colour tracks consistently by instrument family via the track colour strip."
            }
          ]
        },
        {
          "id": "ch2-s4",
          "num": "2.4",
          "title": "Transport controls",
          "blocks": [
            {
              "type": "p",
              "text": "The transport is where playback, recording behaviour, and song-wide musical settings live."
            },
            {
              "type": "ol",
              "items": [
                "Spacebar starts and stops playback. , (comma) returns the playhead to the beginning; the skip buttons move between markers, and you can add markers on the marker track above the arrangement.",
                "The loop button (or /, forward slash) switches the loop region on and off — see section 2.5.",
                "The metronome button toggles the click. Its wrench icon opens setup: pre-count (count-in) length in bars, click sounds, and accents. One bar of pre-count is a good default before recording.",
                "Auto punch records only inside a region you draw on the ruler's punch lane, while playback starts earlier so you can play along into the take. It is the tidy way to fix one phrase.",
                "The record-mode and gear controls open the record panel, where you choose behaviours such as replacing existing MIDI versus layering over it. Leave the defaults until Chapter 4 gives you a reason to change them.",
                "Tempo can be typed, dragged, or tapped: click repeatedly on the word Tempo at the speed in your head. Beside it sit time signature, key signature, and global transpose.",
                "On the right, meters report CPU and disk load (click for detail), the song sample rate, and the MIDI in/out arrows from Chapter 1. The master level and stereo/mono switch mirror the main output channel — the mono switch is a quick check that panned parts do not vanish on a single speaker."
              ]
            }
          ]
        },
        {
          "id": "ch2-s5",
          "num": "2.5",
          "title": "Loop regions",
          "blocks": [
            {
              "type": "p",
              "text": "A loop repeats one stretch of the song — for practising a part, recording takes, or hearing an edit in context. The loop also defines the default range when you export a mixdown, so set it deliberately before exporting."
            },
            {
              "type": "ol",
              "items": [
                "Drag in the top half of the ruler to draw a loop region, or drag the locator flags at its ends. Snap and the quantize value affect where locators land, so check those if a locator refuses to sit where you drop it.",
                "Select an event or part and press P: the loop wraps exactly around the selection.",
                "Press / to activate or deactivate the loop. Playback then cycles inside it.",
                "Fine-tune with the loop start/end fields in the transport: scroll the mouse wheel over a field to move by bars, or drag to adjust. You can also type positions.",
                "With a numeric keypad, Alt+Num1 sets the left locator at the playhead and Alt+Num2 sets the right locator.",
                "Right-click the ruler and enable Loop Follows Selection (Ctrl+Alt+P) when you want the loop to chase whatever event you click. Turn it off again when that starts to annoy you — it will, eventually.",
                "Related: Alt+P enables a play-start marker, so playback always begins from one chosen bar."
              ]
            }
          ]
        },
        {
          "id": "ch2-s6",
          "num": "2.6",
          "title": "The Browser",
          "blocks": [
            {
              "type": "p",
              "text": "Open the Browser from the right-hand tabs and drag from it; that single habit covers most of Studio One."
            },
            {
              "type": "ol",
              "items": [
                "Instruments and Effects tabs list included and third-party plug-ins. Switch the grouping between vendor, type, folder, and flat views, and toggle thumbnails, until finding things feels fast.",
                "Loops holds audio and music loops. In version 7 the selected loop shows a waveform with tempo, length, and format details, and tag filters update dynamically as you narrow style, instrument, and character — so the remaining tags always reflect results that actually exist.",
                "Files browses your drives for audio, MIDI, and video to drag in. If you add files outside Studio One and they do not appear, use the reindex option.",
                "The Plugin Manager (from the Browser's home area) lists everything installed; hide plug-ins you never use so Browser lists stay short, and choose which format — CLAP, VST3, VST2 — is preferred when a plug-in offers several.",
                "Detach the Browser with its up-arrow button to float it, resize it, or move it to a second monitor; reattach it the same way."
              ]
            }
          ]
        },
        {
          "id": "ch2-s7",
          "num": "2.7",
          "title": "The smart Arrow tool",
          "blocks": [
            {
              "type": "p",
              "text": "This is the behaviour behind “I tried to move the clip and it selected a chunk instead.” With the bracket-shaped smart-tool button active, the Arrow tool changes with height inside an event."
            },
            {
              "type": "ol",
              "items": [
                "Hover over the top half of an audio event or MIDI part: the cursor becomes the Range tool (crosshairs). Dragging selects a range — useful for copying two bars, deleting a section, or selecting part of a part to paste elsewhere.",
                "Hover over the bottom half: the cursor is the plain Arrow. Dragging moves the whole event, snapping to the quantize grid if Snap is on.",
                "If a gain envelope is active on an audio event, the top half becomes a trim tool for raising or lowering the selected range's gain.",
                "Prefer predictable tools? Click the bracket button to turn smart behaviour off. Then 1 is always Arrow and 2 is always Range, top and bottom alike. Many people learn faster this way and re-enable the smart tool later."
              ]
            }
          ]
        },
        {
          "id": "ch2-s8",
          "num": "2.8",
          "title": "Auto-scroll: keeping the playhead in view",
          "blocks": [
            {
              "type": "p",
              "text": "Press F to toggle auto-scroll in the arrangement. Version 7.2 added modes, chosen by right-clicking (or long-clicking) the auto-scroll button:"
            },
            {
              "type": "ol",
              "items": [
                "Turn over (the classic behaviour): the view pages forward when the playhead reaches the edge.",
                "Continuous centred: the playhead stays in the middle and the arrangement flows beneath it.",
                "Continuous left: the playhead sits toward the left, showing more of what is coming — popular for scoring to picture and for reading ahead. The Edit view has its own auto-scroll setting, independent of the arrangement, and a synchronise button to lock the editor's position to the arrangement. Set each view the way that suits the work: paging in the arrangement, centred in the editor, for instance."
              ]
            }
          ]
        },
        {
          "id": "ch2-s9",
          "num": "2.9",
          "title": "Zooming and getting around",
          "blocks": [
            {
              "type": "ul",
              "items": [
                "E zooms in horizontally, W zooms out; Alt+Z fits the whole song in view.",
                "Shift+E / Shift+W grow or shrink track heights.",
                "Drag the zoom sliders at the edges of the arrangement, or scroll with modifier keys, for finer control.",
                "Click in the ruler to place the playhead; click an event to select it; double-click to open its editor."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "Spacebar play/stop · , return to start · / loop on/off · P loop to selection",
        "F auto-scroll · 1 Arrow tool · 2 Range tool · 3 Split tool",
        "E/W horizontal zoom · Shift+E/W track height · Alt+Z zoom to fit",
        "Shift+F full screen · Ctrl+Alt+P loop follows selection · Alt+P play-start marker"
      ],
      "exercise": "Open the song from Chapter 1 and navigate for ten minutes without recording. Pin it on the Start Page, hide and reopen each view, and save a trimmed preset. Draw a four-bar loop, activate it with /, press P on an event, and try each auto-scroll mode. Move an event by its bottom half, select a range by its top half, then turn the smart tool off and repeat with 1 and 2.",
      "closingNote": "",
      "videoIds": [
        "DKvM0vCnD94",
        "OwEw-nUX7Ew",
        "gsKDDKiI36k",
        "tyKqMVp2V7U",
        "fgm9mXyVFEI",
        "CsOmaqhtkQc",
        "t5wYLIt-Crk"
      ]
    },
    {
      "num": 3,
      "title": "Creating Your First Song",
      "pages": "pp. 11–14",
      "intro": [
        {
          "type": "p",
          "text": "A first song does not need to be a good song. It needs to prove the whole chain works: create, add tracks, get sound in, arrange a few bars, save, and reopen. This chapter walks that path with one audio track and one instrument track, using the setup and navigation from Chapters 1 and 2. Keep the musical ambition deliberately small — eight bars you finish teach more than a masterpiece you abandon at bar three."
        }
      ],
      "sections": [
        {
          "id": "ch3-s1",
          "num": "3.1",
          "title": "Create the song",
          "blocks": [
            {
              "type": "ol",
              "items": [
                "On the Start Page click New and choose the record-and-mix song option. (Master/release opens the project page for assembling finished songs; rehearse/perform is for live shows. Neither is where you record.)",
                "Name the song something you will recognise in the recent list. You can rename later, but “Untitled 14” helps nobody.",
                "Set the sample rate to match your audio device setting from Chapter 1 — 44.1 or 48 kHz — and leave the bit depth at its default (32-bit float recording is forgiving and standard here).",
                "Set tempo and time signature if you know them; 120 BPM in 4/4 is a fine placeholder. Both can change later, though audio recorded to a click is happiest when the tempo was right from the start.",
                "Check Stretch Audio Files to Tempo (Chapter 1, section 1.8): on for loop-based work, off if imported recordings keep changing speed unexpectedly.",
                "If you use a PreSonus interface, its template in this dialogue pre-builds matching inputs and outputs. Otherwise the empty song is fine.",
                "Click OK. An empty arrangement opens, ready for tracks."
              ]
            }
          ]
        },
        {
          "id": "ch3-s2",
          "num": "3.2",
          "title": "Add your first tracks",
          "blocks": [
            {
              "type": "p",
              "text": "There are two ways in, and you will use both forever."
            },
            {
              "type": "subhead",
              "text": "From the Add Tracks dialogue:"
            },
            {
              "type": "ol",
              "items": [
                "Press T.",
                "Choose Audio for microphone or guitar, set the count, name it (for example, “Vocal” or “Guitar”), set the format to Mono for a single input, and pick the input your source is plugged into.",
                "Click OK. Repeat with Instrument for a MIDI-played sound, or add several tracks at once with the count field."
              ]
            },
            {
              "type": "subhead",
              "text": "From the Browser:"
            },
            {
              "type": "ol",
              "items": [
                "Open the Browser's Instruments tab and drag an included instrument — Mai Tai is a friendly first synth, Presence covers piano and orchestral sounds, Impact is the drum machine — into the empty arrangement.",
                "Studio One creates the instrument track, routes it to Main, and opens the instrument window. Pick a preset you like; sound design can wait.",
                "Dragging a loop from the Loops tab similarly creates an audio track with the loop already on it — the fastest way to get a drum groove under your first idea. Name and colour tracks as you create them. It takes seconds now and saves real confusion once there are twenty."
              ]
            }
          ]
        },
        {
          "id": "ch3-s3",
          "num": "3.3",
          "title": "Set tempo, click, and count-in",
          "blocks": [
            {
              "type": "ol",
              "items": [
                "Click the tempo field in the transport and type your tempo, drag to adjust, or tap repeatedly on the word Tempo to set it by feel.",
                "Turn on the metronome if you will record against it. Open its wrench menu and set a one-bar pre-count so recording starts after a bar of clicks rather than instantly.",
                "Decide where recording begins. Starting at bar 1 is fine; leaving a bar or two of space gives reverb tails and pick-up notes somewhere to live. Section 3.6 shows how to add or remove that space later.",
                "Press , to return to the start, then Spacebar to hear the click and any loop you dragged in."
              ]
            }
          ]
        },
        {
          "id": "ch3-s4",
          "num": "3.4",
          "title": "Record something simple on each track",
          "blocks": [
            {
              "type": "p",
              "text": "Full recording technique is Chapter 4; here the goal is only proof of life."
            },
            {
              "type": "ol",
              "items": [
                "Select the instrument track, confirm your keyboard plays it (Chapter 1), and press the transport Record button. Play a few notes or chords through the pre-count and for four bars, then press Spacebar to stop. A MIDI part appears on the track.",
                "Disarm the instrument track so it is not overwritten, select the audio track, check its input and level, and record a short phrase — voice, guitar, or even clapping along.",
                "Press , and Spacebar to play both back together. If you can hear both, your song works. Everything after this is refinement.",
                "Made a mess? Ctrl+Z undoes, step by step. Deleting an event does not delete the underlying recording file, which stays in the song's pool and can be dragged back."
              ]
            }
          ]
        },
        {
          "id": "ch3-s5",
          "num": "3.5",
          "title": "Arrange a few bars",
          "blocks": [
            {
              "type": "ol",
              "items": [
                "Select a part or event and press D to duplicate it immediately after itself. Four bars become eight in one keystroke.",
                "Move events by dragging their bottom half (Chapter 2's smart Arrow tool); copy with Ctrl+C and paste at the playhead with Ctrl+V.",
                "Press P with an event selected to loop it, / to activate the loop, and listen while you decide what belongs on top.",
                "Trim an event by dragging its left or right edge. With Snap on, edges land on the grid; turn Snap off for free placement.",
                "Add a marker at the start of each section on the marker track, so the transport skip buttons can jump between verse and chorus ideas."
              ]
            }
          ]
        },
        {
          "id": "ch3-s6",
          "num": "3.6",
          "title": "Adding and removing empty bars",
          "blocks": [
            {
              "type": "p",
              "text": "Songs rarely start life with the right amount of space at the front, and sections often need room inserted in the middle."
            },
            {
              "type": "ol",
              "items": [
                "Remove empty bars: choose Edit > Delete Time, set the start and end bars covering the silence, and click OK. Everything after shifts earlier. (Selecting all events with Ctrl+A and dragging them works too, but Delete Time also moves markers and automation correctly.)",
                "Add empty bars: choose Edit > Insert Silence, set where the gap begins and how many bars to add, and click OK. Everything after shifts later.",
                "Ripple edit is the faster cousin: enable the ripple button in the toolbar, and deleting a selected range pulls everything after it forward automatically; pasting pushes later material back to make room. It is powerful and occasionally surprising, so watch what moved and keep Ctrl+Z in mind.",
                "After any of these, play through the join. A shifted chorus that no longer lines up with its marker is easier to fix now than after ten more tracks exist."
              ]
            }
          ]
        },
        {
          "id": "ch3-s7",
          "num": "3.7",
          "title": "Save properly",
          "blocks": [
            {
              "type": "ol",
              "items": [
                "Press Ctrl+S. The first save asks where the song folder lives; the default under Documents > Studio One keeps everything findable from the Start Page.",
                "If prompted about copying external files into the song folder, say yes. The song then carries its samples with it.",
                "Save again after any stretch of work you would hate to redo. Studio One also keeps backup versions, but they are a safety net, not a habit.",
                "Close the song, return to the Start Page, and reopen it from the recent list. Hearing your eight bars come back exactly as left is the real end of this chapter."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "Ctrl+N new song · T add tracks · Ctrl+S save · Ctrl+Z undo",
        "Spacebar play/stop · , return to start · D duplicate · P loop to selection · / loop on/off",
        "Ctrl+C / Ctrl+V copy and paste at the playhead · Ctrl+A select all events"
      ],
      "exercise": "Build an eight-bar sketch from nothing. Create a song at a tempo you choose, drag in a drum loop or an Impact kit pattern, add one instrument track and record a simple chord part, then add one audio track and record anything — a sung line, guitar, or spoken count. Duplicate the best four bars to make eight, insert two empty bars at the front, listen, then delete them again. Save, close, reopen from the Start Page, and pin the song. You have now used every essential move in Studio One at least once.",
      "closingNote": "",
      "videoIds": [
        "5umfo0zBFVw",
        "OwEw-nUX7Ew",
        "gwZMluDRa9Y",
        "t5wYLIt-Crk"
      ]
    },
    {
      "num": 4,
      "title": "Recording Audio",
      "pages": "pp. 15–18",
      "intro": [
        {
          "type": "p",
          "text": "Recording well is mostly decided before you press Record: room, microphone position, and interface gain matter more than any Studio One setting. A clean, dry take can be shaped almost any way in a mix; a clipped, echoey one can only be disguised. This chapter covers the quick path, gain and monitoring, mono versus stereo, punching in, comping takes, and extracting audio from video."
        }
      ],
      "sections": [
        {
          "id": "ch4-s1",
          "num": "4.1",
          "title": "The sixty-second recording path",
          "blocks": [
            {
              "type": "subhead",
              "text": "Once Chapter 1's setup is done, recording really is this short:"
            },
            {
              "type": "ol",
              "items": [
                "Confirm the correct audio device is selected on the Start Page or in Options (Ctrl+,).",
                "Create or open a song and press T to add an audio track. Name it, choose Mono for one microphone or guitar, and select the input it is plugged into.",
                "Arm the track for recording (the round record button on the track header) and check that no other track is armed unless you mean to record it too.",
                "Sing or play the loudest part and watch the meter. Adjust gain on the interface itself (section 4.2) until the level is healthy but never clipping.",
                "Set a one-bar pre-count in the metronome setup, press , to go to the start, and click Record in the transport.",
                "Perform, press Spacebar to stop, then play back. If the take is usable, you are done; if not, undo or record again — takes are cheap."
              ]
            }
          ]
        },
        {
          "id": "ch4-s2",
          "num": "4.2",
          "title": "Gain: set it on the interface, not in the software",
          "blocks": [
            {
              "type": "p",
              "text": "Clipping at the interface — the red light, or the halo ring on some models turning red — bakes distortion into the recording permanently. No plug-in removes it."
            },
            {
              "type": "ol",
              "items": [
                "Perform the loudest passage you will record, not a polite test phrase.",
                "Raise the interface gain until the clip indicator just threatens, then back it down a clear margin. Peaks somewhere around −12 to −6 dB on Studio One's meter are a comfortable target; recording a little quiet is safe, recording clipped is not.",
                "Leave the track fader for balancing playback later. The fader does not change the level being recorded, and neither does dragging the gain handle on a recorded event — that only changes how loudly the finished take plays back."
              ]
            }
          ]
        },
        {
          "id": "ch4-s3",
          "num": "4.3",
          "title": "Monitoring without echo or feedback",
          "blocks": [
            {
              "type": "p",
              "text": "The speaker-shaped Monitor button on a track lets you hear your input through Studio One while recording. Two rules keep it pleasant:"
            },
            {
              "type": "ol",
              "items": [
                "Monitor through headphones, never speakers, when a microphone is live. Speaker sound re-enters the microphone, and at best you record the room twice; at worst you get feedback howl.",
                "If your voice arrives noticeably late in the headphones, lower the block size (Chapter 1) to 128 samples or below for the recording session. If the computer crackles, raise it again and instead use your interface's direct-monitoring control, if it has one, which sends your input straight to the headphones with no delay — then turn Studio One's Monitor button off to avoid hearing yourself twice. By default, selecting a track arms it and engages monitoring together. The wrench menu in the track area holds Monitoring Follows Record and related behaviours; turn it off if you prefer to control the Monitor button manually, for example when an armed track should stay silent until you are ready."
              ]
            }
          ]
        },
        {
          "id": "ch4-s4",
          "num": "4.4",
          "title": "Mono, stereo, and choosing the right format",
          "blocks": [
            {
              "type": "ol",
              "items": [
                "One microphone, one guitar, one bass: Mono. The track shows a single input circle, and the recording is one waveform you can pan anywhere in the mix.",
                "A source with genuinely different left and right signals — a hardware synth's stereo outputs, a stereo microphone pair, a finished backing track: Stereo, showing two input circles and a two-channel waveform.",
                "Recording a single microphone onto a stereo track wastes nothing but clarity: you get the same signal on one side or duplicated, and panning behaves oddly. If a vocal sits stubbornly to one side, check the track format first.",
                "Effects you add to the channel afterwards are heard on playback and can be changed or removed freely. Effects placed on the input channel in the Mix Console, by contrast, are printed into the recording itself. Print nothing until you are sure; the reversible route is almost always better while learning."
              ]
            }
          ]
        },
        {
          "id": "ch4-s5",
          "num": "4.5",
          "title": "The room is part of the recording",
          "blocks": [
            {
              "type": "p",
              "text": "A microphone hears the space as faithfully as the source. Bare walls, windows, and hard floors add a boxy echo that no amount of mixing removes, and layering several echoey tracks multiplies the problem."
            },
            {
              "type": "ol",
              "items": [
                "Deaden the immediate area with what you have: blankets or towels hung behind and beside the singer, a rug underfoot, curtains closed, soft furniture nearby. A small, soft space — even a blanket-draped corner — beats a large bare room.",
                "Get the microphone reasonably close to the source so the direct sound dominates the room sound, and keep that distance consistent between takes.",
                "Clap once where you will record. If you hear a fluttery ring, add soft material until the clap sounds short and dry.",
                "Then leave the take dry. Reverb added later from a send (Chapter 1) can be adjusted or removed; reverb recorded from the room cannot."
              ]
            }
          ]
        },
        {
          "id": "ch4-s6",
          "num": "4.6",
          "title": "Punching in to fix a phrase",
          "blocks": [
            {
              "type": "p",
              "text": "When most of a take is good and one phrase is not, do not re-record everything."
            },
            {
              "type": "ol",
              "items": [
                "Draw the punch region on the ruler's punch lane over the faulty phrase, using the paint cursor that appears at the top of the ruler.",
                "Enable Auto Punch in the transport and place the playhead a bar or two before the region.",
                "Press Record. You hear playback first, recording engages exactly at the region, and disengages at its end. Play along before the punch so your timing and tone match the surrounding take.",
                "Listen across both joins. If the new phrase sticks out, adjust its level with the event gain handle or re-punch with a slightly wider region."
              ]
            }
          ]
        },
        {
          "id": "ch4-s7",
          "num": "4.7",
          "title": "Layers and comping: several takes, one best performance",
          "blocks": [
            {
              "type": "p",
              "text": "Comping means recording multiple takes of the same part and assembling the best sections into one performance. The layers workflow below comes from a Studio One 6.6 tutorial; the feature works the same way in version 7, though small details of the interface may differ slightly."
            },
            {
              "type": "ol",
              "items": [
                "Set a loop over the section (select it and press P, then /) and enable Auto Punch over the same range.",
                "Arm the track and press Record. Each pass around the loop records a new take onto its own layer beneath the main track. Sing or play the part several times without stopping.",
                "Stop and expand the layers using the track's layer controls (the stacked icon on the event or track). Only the layer promoted to the main track is heard; the rest wait silently below.",
                "Solo individual layers to audition them, or hold Alt and click-drag on a layer with the listen tool to hear just that spot.",
                "To build the comp, drag across a good phrase in a layer with the Range tool — the cursor changes automatically inside the layers area — and that section is promoted to the main track. Repeat phrase by phrase, mixing takes freely. Promoted sections show in full colour; unused layer material stays muted in appearance.",
                "Adjust the joins: drag edit points to move a crossfade, and drag its centre handle to change the fade curve if a transition clicks or dips.",
                "When the comp sounds like one performance, right-click it and choose Bounce to New Track (Ctrl+Alt+B) to render a single clean audio file for further editing, keeping the layered original muted as a backup."
              ]
            }
          ]
        },
        {
          "id": "ch4-s8",
          "num": "4.8",
          "title": "Extracting audio from a video file",
          "blocks": [
            {
              "type": "p",
              "text": "Sometimes the source is a phone video — a rehearsal, a voice memo with pictures, a reference clip."
            },
            {
              "type": "ol",
              "items": [
                "Drag the video file from the Browser's Files tab (or from Explorer/Finder) into the arrangement. A video track and player appear, and playback includes the sound, but there is no editable audio track yet.",
                "Click the waveform icon on the video track and confirm creating an audio track from the video's sound. The extracted audio appears as a normal event you can cut, fade, and process.",
                "To edit audio without touching the video, enable the unlink option on the video track first; otherwise splits (3, the Split tool) cut both together.",
                "Quicker still: hold Ctrl while dragging the video file in and release when the prompt offers to extract audio to a new track. Use this when you only want the sound and no video track at all."
              ]
            }
          ]
        },
        {
          "id": "ch4-s9",
          "num": "4.9",
          "title": "After the take: pool, gain, and tempo behaviour",
          "blocks": [
            {
              "type": "ol",
              "items": [
                "Every recording lands in the song's Pool (open it from the right-hand side). Deleting an event from the arrangement does not delete the file; drag it back from the Pool if you change your mind.",
                "The handle at the top centre of an audio event adjusts its playback gain, and the corner handles create fades. Use these for evening out phrases before reaching for compression.",
                "If you later change the song tempo, recorded audio follows only if time-stretching is enabled for the track, with an algorithm chosen in the Inspector: a solo/melodic mode for single lines and vocals, a polyphonic mode for chords and piano, a drums mode for percussion, and a tape mode that pitches down as it slows, like slowing a reel. Pick the mode that matches the material, or leave stretching off for recordings that must stay exactly as performed."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "T add track · , return to start · Spacebar stop/play · Ctrl+Z undo a take",
        "P loop to selection · / loop on/off · 3 Split tool · Ctrl+Alt+B bounce comp to new track",
        "Peaks around −12 to −6 dB; block size 128 or below while monitoring; headphones whenever a microphone is live"
      ],
      "exercise": "Record the same four-bar phrase three ways. First, in the middle of the room at a distance. Second, with a blanket behind you, closer to the microphone, gain set by the loudest note. Third, loop it with Auto Punch, record four passes, comp the best phrases, and bounce to a new track. Compare all three.",
      "closingNote": "",
      "videoIds": [
        "Re1ADi7t06c",
        "Jd94-O55coY",
        "gvLJr3sGHJA",
        "xsW73JmqltQ"
      ]
    },
    {
      "num": 5,
      "title": "MIDI & Virtual Instruments",
      "pages": "pp. 19–22",
      "intro": [
        {
          "type": "p",
          "text": "A virtual instrument turns MIDI notes — instructions that say which pitch to play, when, and how hard — into sound. Nothing is recorded as audio at first, so you can change the notes, the tempo, or even the instrument itself long after the performance. Studio One Pro 7 ships with a compact but capable set of instruments, and this chapter covers finding them, recording them with a controller or with your computer keyboard, keeping a performance inside a chosen scale, and transposing a whole song without rewriting every part."
        }
      ],
      "sections": [
        {
          "id": "ch5-s1",
          "num": "5.1",
          "title": "Meet the included instruments",
          "blocks": [
            {
              "type": "p",
              "text": "Open the Browser with the Browse button at the bottom right, then choose the Instruments tab. Expand the PreSonus folder with its disclosure arrow. A button near the top of the Browser switches between thumbnail pictures and a plain text list; use whichever you can scan faster. The native line-up is:"
            },
            {
              "type": "ul",
              "items": [
                "Impact XT — a pad-based drum machine, covered in depth in Chapter 6.",
                "Mai Tai — a polyphonic analogue-style synthesizer, so it can play chords. Good for pads, basses, and leads, and a friendly place to learn synthesis from presets.",
                "Mojito — a monophonic analogue-style synth: one note at a time, which suits bass lines and simple leads.",
                "Presence XT — a sampled instrument for acoustic sounds such as piano, strings, cello, guitar, and woodwinds. Its sounds come from downloadable sound sets, so if a category looks empty, the set may simply not be installed yet.",
                "Sample One XT — a sampler. Load almost any audio file into it and play that sound up and down the keyboard.",
                "CV Instrument — for sending control signals to external hardware synths. Skip it until you own such gear. In Presence, the grey bar above the keyboard marks the playable range — notes outside it are silent — and the red edge keys switch articulations (sustain, staccato, pizzicato, and so on) when clicked or played on a large controller. Sample One deserves a first experiment because it is so open-ended:"
              ]
            },
            {
              "type": "ol",
              "items": [
                "Drag Sample One XT from the Browser into the Arrange view and drop an audio file — a vocal phrase, a guitar chord, a field recording — onto its waveform display.",
                "Play the root note, usually C3, where the sample sounds at its original pitch and speed. Higher keys raise the pitch and shorten the sound; lower keys do the opposite.",
                "Switch on Follow Song Tempo if you want the pitch to change while the playback speed stays locked to the song tempo. Expect some artefacts the further you stray from the root.",
                "Drag the start and end markers to isolate the portion you actually want, and check the mapping editor if the sound only triggers on one key — widen the low/high range there.",
                "Choose a trigger behaviour: Normal follows the amp envelope and its release time, One Shot plays the whole sample from a tap, and Toggle starts on one press and stops on the next. Mai Tai, Presence, and Sample One share a Mod/FX panel with two effect banks. Presets are the fastest teacher: load one and note which controls it moved."
              ]
            }
          ]
        },
        {
          "id": "ch5-s2",
          "num": "5.2",
          "title": "Adding and recording an instrument",
          "blocks": [
            {
              "type": "ol",
              "items": [
                "Drag an instrument from the Browser into empty Arrange space. Studio One creates an instrument track, arms it for recording, and turns monitoring on.",
                "Play your MIDI controller. If you hear nothing, check the two track buttons first: Record Arm (red) lets the track capture notes, and Monitor (the speaker icon) lets you hear the instrument while you play. With Monitor off, MIDI still arrives but stays silent.",
                "Press Record in the transport, play, and press Spacebar to stop. The result is an instrument part full of notes, not an audio recording.",
                "Double-click the part to open the editor and inspect or adjust notes. Click the small keyboard icon on the track header whenever you want the instrument window back; close it with its X when you need the space.",
                "Press the comma key to return to the song start, then Spacebar to hear the take. Once notes are recorded, Monitor no longer needs to stay on for playback. Two routing menus in the track header matter when something misbehaves. The upper menu chooses which instrument in the song the track's notes will trigger — notes are not welded to the instrument you first loaded, so you can re-voice a part by pointing it elsewhere. The lower menu chooses the input source. All Inputs accepts every controller plus the computer keyboard; a specific device name accepts only that device. If your keyboard suddenly seems dead while another input works, this menu is the first suspect. Keep track and channel distinct: the track holds MIDI, the console channel carries audio, and muting either silences the part. Multitimbral instruments host several sounds at once, each listening on a MIDI channel from 1 to 16. If a second sound never plays, it is probably waiting on channel 2 while your track sends on channel 1; change its channel, or add a track aimed at the same device on channel 2. Multiple audio outputs, where offered, give each sound its own console channel. One preference is worth setting now: Options (Ctrl+,), Advanced tab, MIDI section, Chase Long Notes. With it on, starting playback in the middle of a long held note still sounds that note; with it off, you hear silence until the next note begins, which can make a pad part seem broken."
              ]
            }
          ]
        },
        {
          "id": "ch5-s3",
          "num": "5.3",
          "title": "Playing with the computer keyboard",
          "blocks": [
            {
              "type": "p",
              "text": "No controller handy? Your typing keyboard can stand in."
            },
            {
              "type": "ol",
              "items": [
                "Press Ctrl+, and open External Devices.",
                "Click Add, scroll to the PreSonus folder, select QWERTY Keyboard, and confirm. You only do this once.",
                "Load an instrument, make sure its track is armed and monitored, then press Caps Lock. A small virtual keyboard appears, mapping letter and number rows to white and black keys.",
                "Use the Left and Right arrow keys to shift octave (the display starts around C3), and the Up and Down arrows to change velocity in steps of ten; 80 is the default. Every note you record takes the velocity shown, which is why computer-keyboard takes look perfectly uniform in the editor.",
                "Hold Tab for sustain while you play; release it to lift the pedal.",
                "Press Caps Lock again to hide the keyboard and return the keys to normal typing duty."
              ]
            }
          ]
        },
        {
          "id": "ch5-s4",
          "num": "5.4",
          "title": "Staying in key with the Scale panel",
          "blocks": [
            {
              "type": "p",
              "text": "Studio One 7 adds a Scale panel to the note editor, opened with the keyboard icon near the top of the editor. It works together with the root and scale menus that were already there."
            },
            {
              "type": "ol",
              "items": [
                "Double-click an instrument part to open the editor, then open the Scale panel.",
                "Choose a root note and a scale, for example E minor pentatonic. The one-octave display lights the notes that belong.",
                "Turn on Snap to Scale. In the piano roll, only the light lanes are now available; clicking a dark lane places the note on the nearest in-scale pitch instead. The same snap can be toggled with the checkmark beside the scale menus when the panel is closed.",
                "Click individual keys in the panel to build a custom scale, then store it as a preset from the paper icon so it appears in the scale menu later. The root key itself cannot be removed by clicking; Alt-click a different key to move the root there. Reset returns to a minor triad.",
                "Use the pitch visibility buttons to show All pitches, only Scale pitches (a compact roll with no wrong notes), or only Used pitches (handy for tidying a finished part).",
                "Already recorded notes that wander? Select them, open the editor's Action menu, and choose Pitch > Apply Scale to pull them into the current root and scale. Ctrl+Z undoes it if the result surprises you."
              ]
            }
          ]
        },
        {
          "id": "ch5-s5",
          "num": "5.5",
          "title": "Transposing the whole song",
          "blocks": [
            {
              "type": "p",
              "text": "Event-level and track-level transpose have existed for years: right-click a part or event to transpose it in semitones (audio also offers Tune in cents), or use the Inspector to transpose everything on a track. The newer Global Transpose, in the transport area, moves the whole song by up to twelve semitones either way — perfect for testing whether a vocal sits better a step higher."
            },
            {
              "type": "ol",
              "items": [
                "Click the Global Transpose value, type a number such as 3, and press Enter.",
                "Play the song. Any track that sounds wrong — drums are the usual victim, since transposing them retunes every drum — needs attention in the Inspector: select the track and clear Follow Global Transpose. Tracks you want moved keep the box checked.",
                "To return to the original key, set Global Transpose back to 0. Beware the Freeze Global Transposition command on the right-click menu. It resets the display to 0 while baking the current shift into the tracks that followed it, so the song keeps sounding transposed even though the number says zero — and freezing repeatedly stacks the shift higher and higher. Freeze only when you deliberately want to commit the new key and start again from zero; to undo a transposition, type 0 yourself."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "Caps Lock — show/hide the computer-keyboard instrument; Tab sustains, arrow keys change octave and velocity.",
        "Ctrl+, — Options, including External Devices and Chase Long Notes.",
        "Shift+E — expand the selected track vertically; comma returns to the start; Spacebar plays and stops.",
        "P sets a loop region around the selection; / toggles looping.",
        "Monitor on + Record Arm on = you can hear and capture a live instrument."
      ],
      "exercise": "Build a four-bar sketch using only included instruments. Add Presence with a piano or cello preset and record a simple chord progression, using the computer keyboard if no controller is connected. Add Mai Tai, open the Scale panel, set a root and minor pentatonic scale that matches your chords, enable Snap to Scale, and record or draw a melody that cannot leave the key. Then set Global Transpose to +2, clear Follow Global Transpose on any track that sounds wrong, listen, and return it to 0. Save the song as your Chapter 5 exercise.",
      "closingNote": "",
      "videoIds": [
        "02DL3NSc4T4",
        "l4TMXidUvXE",
        "8c3GFn7Gb8A",
        "18TSqr9mN40",
        "zZhHIWB0nm8"
      ]
    },
    {
      "num": 6,
      "title": "Drum Programming with Impact XT",
      "pages": "pp. 23–26",
      "intro": [
        {
          "type": "p",
          "text": "Drums carry the groove, and Impact XT is Studio One's centre for them: sixteen pads, each holding a sample, played by MIDI notes from C1. Perform live, draw in the drum editor, or click steps into the pattern sequencer; this chapter covers all three, plus newer Impact features and the Loop tool."
        }
      ],
      "sections": [
        {
          "id": "ch6-s1",
          "num": "6.1",
          "title": "Set the tempo and load a kit",
          "blocks": [
            {
              "type": "ol",
              "items": [
                "Decide the tempo first. Click the tempo value in the transport and type a number, or tap repeatedly on the word Tempo to tap it in. (You can also assign a key to tempo tap in Keyboard Shortcuts.)",
                "Open the Browser's Instruments tab, expand PreSonus, and drag Impact XT into the Arrange view.",
                "Click the preset menu at the top of Impact (it reads Default) and choose a kit. The pads fill with sounds; click a pad, or play your controller, to audition.",
                "Note that many factory kits are multi-sampled: a pad may hold several recordings of the same drum, and the velocity of each note decides which layer plays. That is why identical-looking notes can sound different, and why velocity editing later matters so much. Be honest about the factory kits: some sounds are excellent, many are dated. Plan to drag in your own samples for serious work — sample quality sets the ceiling for the beat."
              ]
            }
          ]
        },
        {
          "id": "ch6-s2",
          "num": "6.2",
          "title": "Programming in the drum editor",
          "blocks": [
            {
              "type": "ol",
              "items": [
                "Double-click in the Arrange view at, say, bar 2 to create an instrument part, then drag its right edge to make it two bars long.",
                "Double-click the part. Because the track holds Impact, the editor opens in drum view, with a labelled row per pad instead of a piano keyboard.",
                "Select the part and press P to set a loop region around it, then / to enable looping. Press C if you want the click track while you build.",
                "Double-click in a row to add a hit. A reliable starting groove in 4/4: kick on beats 1 and 3, snare on beats 2 and 4, closed hat on every eighth note. Change the quantize value in the toolbar to move between quarter, eighth, and sixteenth placement; new notes take that length and snap to that grid while Snap (N) is on.",
                "Select a note and press D to duplicate it along the row — the fastest way to fill a hat pattern. Click a row label to audition that drum, and use the audition toggle if the preview sound on every click annoys you.",
                "Set Note Color to Pitch (top of the editor) so each row's notes take the colour of their Impact pad. In a dense pattern this makes kicks, snares, and hats identifiable at a glance. A pattern drawn entirely on the grid at one velocity sounds mechanical. Turn Snap off and nudge hits by hand, or select the notes and use Action > Quantize > Humanize to randomise starts and velocities within ranges you set. Small amounts read as a human drummer rather than a sloppy one. When the two bars feel right, select the part and press D to extend the groove, leaving occasional dropout bars for contrast."
              ]
            }
          ]
        },
        {
          "id": "ch6-s3",
          "num": "6.3",
          "title": "Programming in the pattern sequencer",
          "blocks": [
            {
              "type": "p",
              "text": "The pattern editor trades the piano-roll view for a step grid, which many people find faster for beats."
            },
            {
              "type": "ol",
              "items": [
                "Click in the Arrange view where the pattern should start and press Ctrl+Shift+P to insert a pattern part, then double-click it.",
                "Read the grid as columns of sixteenth notes: 16 steps make one bar of 4/4, grouped as four beats. If your part is two bars, raise Steps from 16 to 32 so the second bar has its own columns instead of mirroring the first.",
                "Click cells to place hits — snare on the columns for beats 2 and 4, kick where you want the weight, hats between. Hovering a filled cell shows an eraser to remove it.",
                "Use the quick-fill buttons above a selected row to set every fourth step, every second step, or every step, then delete the hits you do not want.",
                "Explore the lanes beneath the grid. Velocity varies how hard each hit plays (and which sample layer speaks). Probability below 100% means a hit only sometimes sounds — set a ghost snare or extra hat to about 50% and the pattern evolves on each pass. Delay shifts a hit off the grid for swing-like feel, and Repeat retriggers a step several times for rolls.",
                "Create variations: duplicate the pattern part in the Arrange view, then use the small menu on the part to switch it to a new variation and edit that copy — strip it back for an intro, add a fill for a chorus. Arranging becomes a matter of choosing which variation plays where. Right-click a part under Instrument Parts to convert between MIDI part and pattern."
              ]
            }
          ]
        },
        {
          "id": "ch6-s4",
          "num": "6.4",
          "title": "Impact's newer features",
          "blocks": [
            {
              "type": "p",
              "text": "Several recent additions make Impact feel integrated rather than bolted on:"
            },
            {
              "type": "ul",
              "items": [
                "Embedded editor view. The Impact button in the editor shows pads and the selected pad's parameters, waveform included, without a floating window. The layout adapts as you resize the editor; the keyboard icon still opens the full Impact, and the up-arrow detaches the editor to full screen.",
                "Drag samples straight into the editor. Drag an audio file from the Browser onto a pitch row in the drum or pattern editor and it lands on the corresponding pad. Pads run chromatically from C1, so dropping a kick at C1, then a rattle and snare on the rows below, loads pads in order.",
                "Copy pad settings. Ctrl+Alt-drag one pad onto another to copy its pitch, filter, envelope, and other parameters — handy when several percussion sounds should share a treatment.",
                "Slice a loop across pads. Drag an audio loop from the Browser's Loops tab onto Impact while holding Shift and choose the slice option. The loop is chopped across pads and Studio One creates a MIDI part that triggers the slices in order, recreating the loop. Reorder or mute notes in that part to rearrange the groove. If a slice clicks, nudge its start marker slightly; markers snap to zero crossings to help remove pops.",
                "Layer into Sample One. Ctrl-drag a pad's sample into an open Sample One to stack sounds — a snare plus a clap triggered together, for example. Pin both instrument windows so they stay open while you drag.",
                "Instrument bus in the console. Pads can be routed to separate console channels for individual processing (send the vocal chop to its own channel for reverb, keep the kick dry). Those channels now tuck into a folder under an instrument bus, so the Mix Console stays readable instead of flooding with sixteen drum channels."
              ]
            }
          ]
        },
        {
          "id": "ch6-s5",
          "num": "6.5",
          "title": "Trigger modes: how a pad plays back",
          "blocks": [
            {
              "type": "p",
              "text": "Each pad has a trigger mode in Impact's upper right, and choosing well matters most for loops and long samples:"
            },
            {
              "type": "ul",
              "items": [
                "One Shot — a tap plays the whole sample to the end. The normal choice for kicks, snares, and hats.",
                "Normal — playback follows the amp envelope; release the key or pad and the sound fades over the release time you set (from instant to many seconds). Use it for vocal chops and any sample where you want to control how much plays. The start and end markers offer an alternative: trim the end marker and playback stops there regardless of release.",
                "Loop — the sample repeats while held.",
                "Toggle (available with One Shot and Loop) — one press starts playback, the next press stops it. Ideal for launching a loop hands-free. Set the quantize beside the trigger mode to Bars and a launched loop waits for the next bar line; with quantize off, triggering is immediate."
              ]
            }
          ]
        },
        {
          "id": "ch6-s6",
          "num": "6.6",
          "title": "Extending patterns with the Loop tool",
          "blocks": [
            {
              "type": "p",
              "text": "Studio One 7's Loop tool repeats an event or part without duplicating it into separate pieces."
            },
            {
              "type": "ol",
              "items": [
                "Hover at the bottom-right corner of an audio event or instrument part until the loop cursor appears, then drag right. The content repeats for as long as you drag. Snap and the quantize value govern where the end lands, exactly as with other tools.",
                "Drag a loop handle inside the event to change where every repetition ends. Hold Alt while dragging a handle to change where every repetition starts. This is a creative tool: loop just the second half of a drum part, or shave the last hit off every bar at once.",
                "Alt-click to select individual repetitions and delete them, leaving holes in the pattern, or drag a selected repetition elsewhere.",
                "Right-click the event and toggle the Loop checkbox to remove all repetitions at once. Checking Loop on a plain event extends it to the end of the song, or up to the next event on the track.",
                "Remember the difference from D-duplicates: edits to a looped event — gain, trimming, the loop start and end — apply to every repetition together, while duplicated events are independent. Choose loops for a groove that should stay identical, duplicates for sections you will vary. Drag the loop end inward, release, then drag out again to loop only that fragment."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "P loop region around selection; / loop on/off; C click track; N Snap; D duplicate.",
        "Ctrl+Shift+P insert pattern part; Shift+E expand track; W zoom out; comma return to start.",
        "Ctrl+Alt-drag pad copies its settings; Ctrl-drag copies a sample into Sample One; Shift-drag a loop onto Impact to slice it.",
        "Pattern lanes: velocity, probability, delay, repeat. Trigger modes: One Shot, Normal, Loop, Toggle, plus bar quantize for launching loops."
      ],
      "exercise": "Set the tempo to 90 BPM, load an Impact kit you like, and program a two-bar groove in the drum editor: kick on 1 and 3 with one extra syncopated hit, snare on 2 and 4, hats on eighths. Humanize lightly, colour notes by pitch, then duplicate the part to eight bars. Convert a copy to a pattern, create a stripped-back variation for the first two bars, add a 50%-probability ghost hit and a snare repeat at the end of bar eight, and use the Loop tool to extend a one-bar section while deleting one repetition for a dropout. Play it through and adjust velocities until it stops sounding like a machine — unless that is the sound you want.",
      "closingNote": "",
      "videoIds": [
        "ZugkC2C6EpA",
        "zS8ZIpbCPF0",
        "VWV56QMvMHQ",
        "qVy1XRauguY"
      ]
    },
    {
      "num": 7,
      "title": "Editing Audio & MIDI",
      "pages": "pp. 27–30",
      "intro": [
        {
          "type": "p",
          "text": "Editing is where a rough performance becomes a finished part. MIDI editing moves notes that were never audio to begin with, so it is completely forgiving. Audio editing in Studio One is nearly as safe: events on the timeline are windows onto the original files, so trimming, splitting, and stretching change what you hear without destroying the source. Underneath both sits one shared system — quantize value, Snap, and the grid — so this chapter starts there."
        }
      ],
      "sections": [
        {
          "id": "ch7-s1",
          "num": "7.1",
          "title": "Quantize, Snap, and the grid",
          "blocks": [
            {
              "type": "p",
              "text": "Three controls govern almost every placement decision:"
            },
            {
              "type": "ul",
              "items": [
                "The quantize value in the toolbar (quarter note, eighth, sixteenth, half bar, and so on) sets the subdivision everything references.",
                "Snap, toggled with N, decides whether things jump to those subdivisions or move freely.",
                "The grid lines in the Arrange view and editor show the subdivisions at the current zoom. With Snap on, the quantize value affects far more than note correction: dragging parts, trimming edges, split-tool cuts, paint-tool automation (including preset shapes such as sine waves), and bend markers all land on subdivisions. Turn Snap off for surgical cuts at a breath or off-beat transient. Inside the note editor the same rules apply: dragging notes horizontally, stretching their ends, splitting them, and double-clicking to add new notes all follow the quantize value. A newly added note is exactly one quantize value long, so set the value to quarter notes to draw quarters, sixteenths to draw sixteenths. Quantizing existing notes is a separate action:"
              ]
            },
            {
              "type": "ol",
              "items": [
                "Select the notes to fix — or select nothing, in which case everything in the part is affected. Selection always wins.",
                "Set the quantize value to the subdivision the performance was aiming at, typically eighths or sixteenths. Too coarse a value drags notes to wrong beats.",
                "Press Q. Notes move to the nearest subdivision.",
                "Listen critically. Full quantization can make a human performance robotic; undo (Ctrl+Z) and try a finer value, quantize only the worst notes, or use Humanize afterwards to reintroduce small variations. Two related buttons sit beside the quantize value. IQ (Input Quantize) quantizes notes as you record them, snapping each one to the grid the moment it lands. It suits tightly programmed parts, but it permanently removes the feel of the take, so most players leave it off and quantize selectively later — if you do use it, a fine value such as sixteenths corrects gently while quarter notes will visibly rearrange your playing. AQ (Auto Quantize) applies quantization automatically to notes you move or add in the editor."
              ]
            }
          ]
        },
        {
          "id": "ch7-s2",
          "num": "7.2",
          "title": "Editing MIDI notes",
          "blocks": [
            {
              "type": "p",
              "text": "An instrument part is a container: trimming its edges hides notes rather than deleting them, and Alt-dragging the part copies the whole performance to another track or instrument. Double-click a part, press F2, or use the Edit button to open the editor. Check the view buttons at the top left if the editor looks unexpected — piano view for melodic parts, drum view for Impact, score view for notation — and detach it with the up-arrow for full screen or a second monitor."
            },
            {
              "type": "subhead",
              "text": "Core note operations:"
            },
            {
              "type": "ol",
              "items": [
                "Select by clicking, Shift-clicking to add, or dragging a rectangle around a group. Ctrl+A selects everything in the part.",
                "Move notes by dragging, or with the arrow keys: Up/Down changes pitch by semitone, Shift+Up/Down by octave.",
                "Resize by dragging a note's edge; Snap and the quantize value decide the increments.",
                "Add notes by double-clicking empty grid, or with the paint tool (3): Alt-drag paints a run of notes at the current quantize length.",
                "Delete selected notes with Delete, or double-click a note to remove it.",
                "Split and rejoin: zoom in vertically (data zoom, bottom right of the editor) and hover over a note. The cursor changes by zone — at the top it becomes a velocity drag, at the bottom a split tool; hover at a split point and a glue cursor rejoins the pieces. For precise work, the Inspector shows the selected note's start, end, length, and pitch; hover a field and use the mouse wheel to adjust by bars, quarters, sixteenths, or ticks, or type a value. Action > Spot places notes by bars, seconds, samples, or frames. Velocity lives in the lane below the notes. Varying it is the quickest way to make a programmed part expressive, especially with multi-sampled instruments. Note Color helps you read the editor: Pitch (each pitch or pad its own colour), Velocity, or Scale (in-scale blue, out-of-scale red). Display options add an in-note velocity bar, black selection, and note-controller data. One expressive trick: with the paint tool active and a chord selected, hold Alt+Ctrl and drag sideways from the top note to strum the chord, spreading its notes in time like a guitar. Turn Snap and Snap to Scale off first if they fight the gesture."
              ]
            }
          ]
        },
        {
          "id": "ch7-s3",
          "num": "7.3",
          "title": "Editing audio events",
          "blocks": [
            {
              "type": "p",
              "text": "Think of an audio event as a window: the file underneath is untouched, so every edit below is reversible."
            },
            {
              "type": "ol",
              "items": [
                "Trim by dragging either edge; drag back out to reveal audio you hid earlier.",
                "Split with the split tool or by Ctrl-clicking with the arrow tool. With Snap on, splits land on subdivisions; with Snap off, zoom in and cut exactly at a breath or transient.",
                "Delete a section by selecting a range with the arrow tool's range selection and pressing Delete, or use the eraser tool on whole events.",
                "Mute an event with the mute tool or Shift+M, without affecting the rest of the track.",
                "Adjust level and fades with the event's gain handle and the fade handles at its top corners — short fades at edit points prevent clicks.",
                "Duplicate with D, or Alt-drag to copy an event to a new position or track. Watch one import behaviour: with Stretch Audio Files to Song Tempo enabled, imported files with embedded tempo are stretched to the song tempo. If a loop sounds wrong, set the Inspector's Time Stretch to Don't Follow. When stretching is intended, choose the mode to suit: Drums for percussive material, Sound or Solo for melodic parts, Tape Resampler for sampler-style pitch/speed coupling. Right-click an event for file tempo, speed factor, normalize, reverse, and Melodyne (Ctrl+M / Ctrl+Alt+M). The Strip Silence panel removes quiet gaps between phrases in one pass; start from the defaults and check quiet note tails survive."
              ]
            }
          ]
        },
        {
          "id": "ch7-s4",
          "num": "7.4",
          "title": "Quantizing audio with bend markers",
          "blocks": [
            {
              "type": "p",
              "text": "When a recorded part drifts against the grid, bend markers let you stretch or compress sections of audio to correct timing. The honest first resort is another take — correction tools rarely beat a good performance — but the tools are there when a take is otherwise the one."
            },
            {
              "type": "subhead",
              "text": "Automatic method:"
            },
            {
              "type": "ol",
              "items": [
                "Select the audio event and open the Audio Bend panel.",
                "Click Analyze. Studio One detects transients — the sharp attacks at note starts — and places bend markers on them. Adjust the threshold slider if it finds too many or too few.",
                "Set the quantize value to match the part (eighths for a loose bass line, sixteenths for tighter playing).",
                "In the panel's Action menu choose Quantize (Slice is the alternative, which cuts the event at the markers — useful for chopping drum loops), then click Apply. Markers, and the audio around them, move to the nearest subdivision."
              ]
            },
            {
              "type": "subhead",
              "text": "Manual method:"
            },
            {
              "type": "ol",
              "items": [
                "Right-click the event and enable the bend marker view so markers are visible.",
                "Activate the bend tool (7) and click to add markers just before the notes you want to move. Turn Snap off for precise placement, on for grid-locked placement.",
                "Drag a marker to shift that section earlier or later. Colour tells the story: green sections are compressed, red sections stretched, and deeper shades mean more processing — a warning that artefacts may follow.",
                "Right-click > Audio > Detect Transients offers the same automatic markers without the panel, and you can assign it a keyboard shortcut, or build a macro that detects and quantizes in one step. Always A/B against the original with Ctrl+Z. Moving one marker often sounds better than quantizing everything."
              ]
            }
          ]
        },
        {
          "id": "ch7-s5",
          "num": "7.5",
          "title": "Transposing audio",
          "blocks": [
            {
              "type": "p",
              "text": "Several routes, from surgical to sweeping:"
            },
            {
              "type": "ol",
              "items": [
                "One event: right-click it and set Transpose in semitones, or Tune in cents for fine correction. The Inspector shows the same values for the selected event; Ctrl-click a value to reset it to zero.",
                "Whole track: use the Inspector's transpose controls so every event on the track moves together.",
                "Whole song: Global Transpose in the transport, with Follow Global Transpose checked per track in the Inspector — and remember Freeze commits the shift rather than undoing it (Chapter 5).",
                "Tape-style: Alt-drag an event edge to time-stretch; with the track's stretch mode set to Tape Resampler, shortening raises pitch and lengthening lowers it, sampler-fashion.",
                "Note by note: Melodyne (Ctrl+M) on a monophonic line lets you move individual notes, within the limits of your Melodyne edition.",
                "Play it: right-click > Audio > Send to New Sample One loads the event into the sampler, root at C3, where keys transpose it and Follow Song Tempo can hold the speed steady. Quality degrades the further you transpose; a few semitones is usually safe."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "N Snap on/off; Q quantize selection (or all notes); IQ/AQ input/auto quantize beside the quantize value.",
        "F2 or double-click opens the editor; 1 arrow tool, 3 paint tool in the editor; 7 bend tool; Shift+M mute event.",
        "D duplicate; Alt-drag copy; Ctrl+Z undo; Ctrl+M / Ctrl+Alt+M apply/remove Melodyne.",
        "Inspector note fields: mouse wheel adjusts bars, quarters, sixteenths, ticks."
      ],
      "exercise": "Record or draw a short, deliberately imperfect piano part, then fix it three ways: quantize only the worst bar with Q at sixteenths, nudge two notes by hand with Snap off, and vary velocities so the melody accents fall naturally. Switch Note Color to Velocity to check your work. Then take an audio loop, split it at a transient with Snap off, mute one slice with Shift+M, transpose another slice up two semitones, and finally run Audio Bend Analyze and Quantize on a copy to hear the difference. Undo back to the version you like best.",
      "closingNote": "",
      "videoIds": [
        "HbAC2PweDzs",
        "2rcRQC2lR4A",
        "Qm9yx-irgOI",
        "WXx4_e94AuQ",
        "1TjWuEJnPts",
        "YYLTe3vjmZ4",
        "7bjny1u6U2s"
      ]
    },
    {
      "num": 8,
      "title": "Effects",
      "pages": "pp. 31–34",
      "intro": [
        {
          "type": "p",
          "text": "Effects shape the sound of everything you have recorded and programmed: EQ and compression to control tone and dynamics, delay and reverb to place sounds in a space, saturation and modulation for character. Studio One gives you three places to put them — inserts on a channel, effects on a single event, and sends feeding a shared effects channel — and knowing which to reach for is most of the skill. This chapter also covers saving whole chains for reuse, organising your plug-in list so the right tool is findable, and the stem-separation feature that can pull a finished mix apart."
        }
      ],
      "sections": [
        {
          "id": "ch8-s1",
          "num": "8.1",
          "title": "Inserts: effects on a channel",
          "blocks": [
            {
              "type": "p",
              "text": "An insert processes everything on its channel, in order, top to bottom. There are several equivalent ways to add one:"
            },
            {
              "type": "ol",
              "items": [
                "From the Browser: open the Effects tab, expand a vendor (PreSonus effects are alphabetical, so the EQ hides under Pro EQ), and drag the effect onto a track or console channel. The magnifying glass searches by name if scrolling palls.",
                "From the Inspector: select the track, open the Inspector (I), and use the + in the channel strip's Inserts section to pick from a menu. Clicking an inserted effect once shows a micro view of key parameters; double-clicking opens its full window.",
                "From the Mix Console: the + at the top of a channel's Inserts section works the same way, and is fastest when you are already mixing. Once inserted, drag effects up or down to reorder them — order matters, since EQ before compression sounds different from compression before EQ. Drag an effect onto another channel to copy it with its settings intact; drag from the Inserts header itself to copy the whole stack at once. The drop-down arrow on the Inserts section offers Disable All (bypass everything to hear the dry signal) and Remove All. Individual effects have their own power buttons for A/B comparisons — use them constantly, and match levels when you do, because louder almost always sounds better even when it is not. Presets are starting points, not answers. A vocal EQ preset was tuned for someone else's voice and microphone; load it, see what it does, then adjust. When you dial in something you like, store it: open the effect, click the paper icon at the top left, choose Store Preset, and name it, optionally with a description and subfolder. It then appears in that effect's preset menu in every song."
              ]
            }
          ]
        },
        {
          "id": "ch8-s2",
          "num": "8.2",
          "title": "Event effects: processing one moment",
          "blocks": [
            {
              "type": "p",
              "text": "Sometimes only one word or one hit needs treatment — a delay throw on the last word of a line, a filtered intro bar. Splitting the event and adding inserts to a new track works, but event effects are cleaner:"
            },
            {
              "type": "ol",
              "items": [
                "Split the event around the moment (Ctrl-click with the arrow tool; Snap off for a precise cut).",
                "Right-click the new event and open Event Effects, then add the effect you want.",
                "Adjust its parameters and play through the edit to check the transition. The effect applies only to that event; neighbouring events on the same track are untouched. This keeps the arrangement readable and avoids track sprawl for one-off moments."
              ]
            }
          ]
        },
        {
          "id": "ch8-s3",
          "num": "8.3",
          "title": "Sends: shared effects",
          "blocks": [
            {
              "type": "p",
              "text": "Reverb and delay usually belong on a send: several tracks feed one effects channel, each contributing a different amount, which glues them into the same space and saves CPU."
            },
            {
              "type": "ol",
              "items": [
                "Select the tracks that should share the effect (Ctrl-click to add to the selection).",
                "In the Mix Console, click the + in one selected channel's Sends section and choose Add FX Channel. All selected tracks are routed to the new channel at once. (Alternatively, right-click empty console space, add an FX channel first, then add sends to it track by track.)",
                "Insert your reverb on the FX channel and set its mix to 100% wet. The dry signal already reaches the mix through each track's own channel; the FX channel should return only the effect.",
                "Set each track's send level to taste — more for the lead vocal, less for the backing parts. The FX channel's fader then controls the overall effect level for everyone. The same pattern serves parallel compression, a shared delay, or a chorus several synths dip into. If an effect must react to one track only and change its core sound — EQ, compression, saturation, a guitar amp — it belongs in that channel's inserts instead."
              ]
            }
          ]
        },
        {
          "id": "ch8-s4",
          "num": "8.4",
          "title": "Saving and managing FX chains",
          "blocks": [
            {
              "type": "p",
              "text": "When a channel's whole stack works — say a vocal chain of EQ, delay, and a third-party reverb — save it as an FX chain so the next song starts from your sound instead of from scratch. This works with native and third-party plug-ins alike."
            },
            {
              "type": "ol",
              "items": [
                "Click the drop-down arrow at the top of the channel (in the console or Inspector) and choose Store FX Chain.",
                "Name it and, importantly, give it a subfolder such as My Presets. Chains appear grouped by that folder wherever you recall them.",
                "In any song, recall the chain from the same drop-down menu, from the Inspector, or from the Browser's Effects tab under FX Chains, dragging it onto the target track. All effects load with their settings. One caution: chains are level-sensitive. Compression and saturation respond to how loud the incoming signal is, so a chain tuned on a hot recording will under-react on a quiet one. Gain-stage the new track to a similar level, then adjust parameters by ear. To delete a chain, right-click it in the Browser and choose Show in Explorer (or Finder), delete the file or folder there, then return to the Browser's Home tab and click Reindex Presets. Without reindexing, Studio One keeps listing the deleted chain even though the file is gone."
              ]
            }
          ]
        },
        {
          "id": "ch8-s5",
          "num": "8.5",
          "title": "Sorting and hiding plug-ins",
          "blocks": [
            {
              "type": "p",
              "text": "As your collection grows, the Browser's organisation decides whether you find things. The Sort By menu at the top of the Instruments and Effects tabs offers four views, and the same choices apply to both:"
            },
            {
              "type": "ul",
              "items": [
                "Vendor (the default) groups by manufacturer — PreSonus, then your third-party brands.",
                "Flat lists everything alphabetically in one long scroll; pair it with the search field (type rev to see only reverbs) and clear the search with its X.",
                "Folder groups by category — analysis, delay, distortion, EQ, reverb — based on how each manufacturer tagged the plug-in. Tagging is imperfect, so a favourite reverb may be missing from the reverb folder; do not treat the folders as complete.",
                "Type groups by format: native Studio One effects, CLAP, VST3, and so on. The thumbnail toggle switches between pictures and compact text. Right-click any plug-in to hide it — hide the instruments you never use, such as the CV Instrument if you own no hardware synths — or to mark it a favourite, which collects it under a Favourites section at the top. To bring hidden plug-ins back, click the wrench icon to enter manage mode and re-select them, then click the wrench again to exit. For bulk housekeeping, open the Plug-in Manager from the Browser's Home tab. Filter by format or vendor to see only part of the list, hide or show with the circles beside each name, and set format priority: if a plug-in exists in several formats, the highest-priority format is the one shown and the duplicates are hidden. Changing priority needs a restart to take effect."
              ]
            }
          ]
        },
        {
          "id": "ch8-s6",
          "num": "8.6",
          "title": "Stem separation",
          "blocks": [
            {
              "type": "p",
              "text": "Studio One 7 can split a finished stereo recording into stems — vocals, drums, bass, and everything else — using machine learning. It is useful for practising along with a song minus its vocal, studying how a mix is built, or rescuing elements from your own old mixes. Use it on material you have the right to work with."
            },
            {
              "type": "ol",
              "items": [
                "Import the song and select its audio event.",
                "Press Ctrl+U, or right-click and choose Audio > Separate Stems.",
                "Tick the stems to extract — vocals, drums, bass, other — and click OK. Processing takes a while on slower computers; a few minutes is normal.",
                "The original event is muted automatically and the stems appear in a folder track. Solo each stem to hear the separation quality; expect some artefacts, especially on dense mixes.",
                "Alternatively, tick Consolidate and select a subset — vocals plus drums, say — to bounce just those elements combined into a single new track, with the rest removed. This is the quick route to a karaoke-style backing or an a cappella. Treat the results as raw material rather than pristine multitracks: bleed and watery artefacts are part of the current technology, though they improve quickly. Muting the vocal stem under your own singing, or chopping the drum stem into Impact, hides most flaws."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "I Inspector; T Add Tracks dialog; Ctrl+N new song; Ctrl+U separate stems.",
        "Shift+E expand track; W zoom out horizontally; Alt+Z zoom to fit whole arrangement (Shift+W shrinks track height); D duplicate.",
        "Sends: effect at 100% wet on the FX channel, blend with send levels. Inserts: order matters, bypass to A/B.",
        "After deleting chains or presets on disk: Browser Home tab > Reindex Presets."
      ],
      "exercise": "Take a song with a vocal or lead instrument. Build an insert chain of Pro EQ (gentle low cut) plus a compressor, and A/B it with Disable All at matched level. Split the final phrase of the lead onto its own event and give it an event delay. Create a shared reverb: select three tracks, add an FX channel, set the reverb to 100% wet, and balance the send levels so the lead sits in front. Store the lead's insert chain into a My Presets subfolder, open a new song, and recall it onto a fresh track. Finally, sort your effects by Folder, hide two plug-ins you never use, favourite your go-to reverb, and — if you have a finished mix of your own — run stem separation on it and solo each stem.",
      "closingNote": "",
      "videoIds": [
        "uMCcJ11hkE4",
        "JSB4fllxLjE",
        "7npGMuAEpBM",
        "yQDLj_uZOyA"
      ]
    },
    {
      "num": 9,
      "title": "Mixing: Console, Gain Staging & Automation",
      "pages": "pp. 35–38",
      "intro": [
        {
          "type": "p",
          "text": "Mixing gets easier once you stop treating every volume control as the same thing. Level can change at the interface, on the event, at the top of a channel, inside plug-ins, at the fader, on a bus, and at the main output — a chain, in that order. This chapter follows the chain, then covers filtering, scenes, peak readouts, Solo Safe, and automation."
        }
      ],
      "sections": [
        {
          "id": "ch9-s1",
          "num": "9.1",
          "title": "Gain staging: set levels in signal order",
          "blocks": [
            {
              "type": "p",
              "text": "Start at the interface: set its physical gain knob so the loudest part does not clip. No software control can repair a clipped waveform."
            },
            {
              "type": "subhead",
              "text": "Inside Studio One, work in this order:"
            },
            {
              "type": "ol",
              "items": [
                "Interface input gain (rarely needed). Open the Mix Console and click Show Inputs on the left to reveal channels for your physical inputs. Leave their gain at 0 dB normally; raise it only for an unusually quiet source, such as a gain-hungry dynamic microphone. Ctrl-click resets a knob to 0 dB.",
                "Event gain. Drag an event's gain handle (top-center) to change that event only — ideal when one take is too quiet. Ctrl-click resets. Data Zoom, by contrast, only makes waveforms look bigger.",
                "Gain envelope. Right-click an event and enable Gain Envelope to draw level changes inside it — lifting a soft word in a vocal, or pulling down a harsh syllable before it reaches a compressor. It can be bypassed or hidden from the same menu without deleting your points.",
                "Channel Input Controls. In the console, click the wrench icon and enable Input Controls under Channel Components (Quanta uses Shift+I). The gain knob at the top of each channel sets how hard the signal hits the first insert. This is where deliberate gain staging happens.",
                "Plug-in to plug-in. Keep levels roughly consistent through inserts using each plug-in's input/output controls, especially with analog-modeled plug-ins that have a sweet spot and saturate when driven.",
                "Channel fader, then bus fader. The fader is your musical balance control, not a repair tool. If channels feed a bus, the bus fader is the last adjustment before the main output.",
                "Main output. Leave the main fader at 0 dB. If the mix is too hot going into your final plug-ins, adjust gain at the front of the main insert chain (for example with the Mix Tool) instead. For step 4, insert the VU Meter and set Input Control gain so the signal hovers near 0 VU (roughly −18 dBFS), leaving peak headroom and feeding analog-style plug-ins as intended. Quanta's routine: reset faders to 0 dB, gain-stage, build a rough fader balance, then add processing. Fader positions then mean something."
              ]
            }
          ]
        },
        {
          "id": "ch9-s2",
          "num": "9.2",
          "title": "Console features worth knowing",
          "blocks": [
            {
              "type": "p",
              "text": "Open the console with the Mix button at the bottom right (F3 toggles it in the default key set)."
            },
            {
              "type": "ol",
              "items": [
                "Wrench menu. The wrench at the console's top left controls what strips show: colorized strips, Input Controls, polarity, icons, notes, and more. If the console does not look as expected — especially coming from another DAW — look here first.",
                "Resizing. Drag the horizontal borders above the sends area and above the faders to give either more height; taller faders make small adjustments easier.",
                "Fader Flip. Click Fader Flip (top left) and the faders turn green and control send levels instead of channel volume. With many tracks feeding a reverb, this beats adjusting tiny send knobs. Click again to return. Green faders behaving oddly usually means Fader Flip is on.",
                "Copying inserts. Drag one insert to another channel to copy it; drag the Inserts header to copy the whole chain.",
                "Micro views. Click an insert or instrument header for compact in-strip controls; choose which instrument parameters appear via Setup Micro Edit Parameters. Multi-output instruments can expose extra outputs as channels; in version 7, right-click one and choose Create Instrument Bus to fold them under one expandable channel.",
                "Meters and LEDs. Right-click a meter for Peak or Peak+RMS, RMS length, Peak Hold, and pre-fader, post-fader, or post-panner metering. Arming or monitoring a track changes its meter style (green, 0 dB at top) — that is normal. The small strip LEDs show whether inserts, sends, and Mix FX are present and active.",
                "Panning and Channel Editor. Double-click the pan section for a larger control and Balance/Dual/Binaural modes. The button at the bottom of a strip opens the Channel Editor; left/right arrows step through channels.",
                "Listen Bus. A separate monitoring path for room/headphone correction, heard but never printed; right-click empty console space to enable it."
              ]
            }
          ]
        },
        {
          "id": "ch9-s3",
          "num": "9.3",
          "title": "Filtering channels in a big session",
          "blocks": [
            {
              "type": "p",
              "text": "With dozens of channels, filter instead of scrolling."
            },
            {
              "type": "ol",
              "items": [
                "Click the hamburger button at the console's bottom left to show the Channel List.",
                "Click the eye beside any channel to hide/show it; drag down the eye column to change many at once.",
                "Use the buttons at the panel's bottom to show/hide whole types: audio, instrument, FX, bus, VCA, aux.",
                "Type in the search field (for example, \"strings\"), press Enter, and only matching names remain; click the X to clear.",
                "The ellipsis (…) button offers presets: show only soloed or muted channels, hide muted or disabled ones, and undo/redo visibility changes.",
                "Right-click a bus, VCA, or FX channel to hide its related channels when you want the group result without its members; right-click again to show them. Link Visibility of Track List and Console (Channel List wrench menu) decides whether hiding a channel also hides its Arrange track; turn it off to filter the console only."
              ]
            }
          ]
        },
        {
          "id": "ch9-s4",
          "num": "9.4",
          "title": "Mix Console Scenes: alternate mixes without duplicate songs",
          "blocks": [
            {
              "type": "p",
              "text": "Scenes snapshot console settings inside the song — safer than Save As copies."
            },
            {
              "type": "ol",
              "items": [
                "Click Show Scenes near the console's bottom left.",
                "Check Recall Options first and tick everything you want captured: faders, panning, inserts, sends. This is the whole trick — if inserts are not included, recalling restores faders and pan but leaves newer plug-ins in place, which looks like the scene failed.",
                "Click +, name the snapshot (\"Original Mix\"), press Enter.",
                "Make experimental changes, click + again, and name the new scene (\"Alt Mix 1 — new reverb\").",
                "Double-click a scene to recall it; a single click only selects.",
                "Right-click a scene to recall, rename, update with current settings, or remove it. Scenes can also be limited to selected channels, so you can snapshot only the drum bus."
              ]
            }
          ]
        },
        {
          "id": "ch9-s5",
          "num": "9.5",
          "title": "Numeric peak readings and Solo Safe",
          "blocks": [
            {
              "type": "p",
              "text": "Channel meters show no numeric peak value by default, but there is a workaround:"
            },
            {
              "type": "ol",
              "items": [
                "Select channels (click the first, Shift-click the last).",
                "Click + in the inserts area, type \"Level,\" and add the Level Meter to all selected channels at once.",
                "Click its header for the micro view: numeric peak readout at the top, plus a correlation meter.",
                "To hide correlation, double-click the header, switch Correlation off, and save a preset (paper icon). Later, select all channels and drag that preset from the Browser onto them in one move.",
                "The readout can switch between Peak, RMS, and K-scales (K-20 to K-12). Solo Safe is the opposite tool: a channel that survives soloing others. FX channels are Solo Safe by default — hence the green solo button and your reverb surviving when you solo a dry track. Hold Shift and click S on any channel or track to toggle it. Use it for a narration or reference you always want audible, and remember it when a supposedly muted channel keeps playing."
              ]
            }
          ]
        },
        {
          "id": "ch9-s6",
          "num": "9.6",
          "title": "Automation: part vs. track, modes, and editing",
          "blocks": [
            {
              "type": "p",
              "text": "Part automation sits inside a MIDI part and moves with it; a small circle on the knob marks an automated parameter. Track automation sits on its own lane and controls volume, pan, sends, and plug-in parameters. The source tutorial is 5.5; the workflow carries into 7."
            },
            {
              "type": "ol",
              "items": [
                "Right-click a fader, pan knob, or plug-in parameter and choose Edit Automation; a lane for that parameter appears. Audio tracks already have volume and pan lanes. Press A to show automation on all tracks, and use the lane drop-down to switch parameters.",
                "Set the mode at the bottom of the channel or lane: Off ignores automation, Read plays it, Touch writes while you hold the control then returns to the old value, Latch keeps writing the last value until playback stops, Write overwrites continuously. After recording in Touch or Latch, switch back to Read.",
                "To record, choose Touch or Latch, press Play or Record, and move the control or a mapped hardware knob. To draw, click in the lane with the Arrow tool to add points; hover between points until the white circle appears, then drag to bend the segment into a curve.",
                "With Snap on, points land on the current quantize value; turn Snap off for free placement.",
                "Click and hold the Paint tool for shapes — line, parabola, square, triangle, saw, sine — then drag across a lane. With Snap at a half note, a sine shape becomes a tidy rhythmic sweep.",
                "The Transform tool scales, stretches, or flips existing automation by its handles and corners. Hovering at a lane's top edge gives a trim cursor to nudge the whole lane up or down.",
                "Clean up: double-click a point to delete it, Ctrl+A then Delete clears a lane, and right-clicking a parameter name removes the lane. Check two settings under Options (Ctrl+,) > Advanced > Automation: Automation Follows Events (on by default) and Default Envelopes for New Audio Tracks (volume and pan; add mute if you use it often)."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "Mix button or F3 · Shift+I (Input Controls, as in the video) · Ctrl-click resets to 0 dB · Shift+click S (Solo Safe) · A (show automation) · Ctrl+, (Options)."
      ],
      "exercise": "On a song with six-plus tracks: reset faders to 0 dB, gain-stage each channel near 0 VU, build a fader-only balance, and save it as a scene (faders, pan, inserts ticked). Add a reverb send, set levels with Fader Flip, record a volume dip in Touch mode, switch to Read, save a second scene, and flip between them to confirm everything changes.",
      "closingNote": "",
      "videoIds": [
        "Kc0Ez1k2-EU",
        "xNhQlJyPOQg",
        "1cBhYbiZmCQ",
        "zB7GhO0cuEg",
        "3W5yLI04FUc",
        "2svFYWzRmJM",
        "ngUOMfyyfrM"
      ]
    },
    {
      "num": 10,
      "title": "Mastering & Export",
      "pages": "pp. 39–42",
      "intro": [
        {
          "type": "p",
          "text": "\"Mastering\" in Studio One can mean two different jobs. One is finishing a single song: checking levels, adding final processing on the main output, and exporting a file. The other is assembling several finished songs into an album in the Project Page, where track order, spacing, metadata, and consistent loudness are handled together. This chapter covers both, plus the two export skills you will use constantly — stems for collaborators and bouncing to print processing inside a song. One clarification first: the video titled \"Mastering the Included Tools\" is about mastering Studio One's editing tools (Arrow, Range, Split, Paint, and friends, selected with number keys 1–7 or by right-clicking in the Arrange view), not about mastering plug-ins. Those tools still matter here — the Paint tool draws automation shapes, and the Range tool selects exact export regions — but do not expect a mastering chain from that title."
        }
      ],
      "sections": [
        {
          "id": "ch10-s1",
          "num": "10.1",
          "title": "Finishing a song on the main output",
          "blocks": [
            {
              "type": "p",
              "text": "Before exporting anything, give the mix a final level check:"
            },
            {
              "type": "ol",
              "items": [
                "Leave the main fader at 0 dB. If the mix hits your final plug-ins too hot, lower the gain at the front of the main insert chain (for example with the Mix Tool, checked against a VU meter) rather than dragging the main fader down.",
                "Watch the main meter for clipping, and use the Level Meter trick from Chapter 9 if you want a numeric peak readout.",
                "Put monitor- or headphone-correction plug-ins on the Listen Bus, not the main output, so correction is heard while you work but never printed into the export. In the console, right-click empty space to enable the Listen Bus if it is not visible, add the correction there, and select your monitoring outputs.",
                "Check the mix in mono if your output section offers a mono switch, and at low volume; problems that survive both checks are usually real."
              ]
            }
          ]
        },
        {
          "id": "ch10-s2",
          "num": "10.2",
          "title": "The Project Page: mastering an album",
          "blocks": [
            {
              "type": "p",
              "text": "The Project Page is Studio One's dedicated mastering environment. The clearest overview videos are from versions 3 and 5.5, so button placement in 7.2 may differ, but the concepts and workflow are the same. A Project holds several songs (or rendered mixes) in sequence, each with its own inserts, plus a master section whose processing applies to every track."
            },
            {
              "type": "ol",
              "items": [
                "Create a new Project from the Start Page, name it, choose a location and sample rate.",
                "Drag songs or audio files in from the Browser (F5 toggles the Browser). Songs imported from Studio One Song files stay linked: the Update function refreshes the Project when you change a mix in its Song, so you do not have to re-export manually after every tweak.",
                "Arrange the running order by dragging tracks in the timeline. Set the pause between songs in the track list, and select each track to edit its title, artist, and other metadata, plus album artwork in the project information area.",
                "Add per-track inserts for fixes that belong to one song only — a de-esser here, a gentle EQ there. Add shared processing (limiting, overall EQ) in the Master inserts so it applies to the whole album consistently.",
                "Use each track's gain envelope to ride a song's level up or down over time, and the Listen Bus for correction plug-ins that must not render.",
                "Press A to show automation lanes; track volume and insert parameters can be automated, drawn with the Arrow or Paint tool (keys 1 and 2 in this page), or performed with a mapped hardware controller.",
                "Judge consistency with the meters: spectrum, level (including K-20/K-14 scales), phase, and a clip indicator. Flip to mono to check compatibility, and watch the total-time readout if you are aiming at a CD-length sequence.",
                "Finish with Burn for a Red Book audio CD or disc image, or Digital Release to render files such as WAV or MP3 (up to 320 kbps) with metadata embedded. The discipline the Project Page enforces is the point: songs are compared back-to-back at matched levels, spacing and metadata are set once, and a mix change in a Song can flow through with Update instead of starting the album over."
              ]
            }
          ]
        },
        {
          "id": "ch10-s3",
          "num": "10.3",
          "title": "Exporting a mixdown",
          "blocks": [
            {
              "type": "subhead",
              "text": "For a single finished file:"
            },
            {
              "type": "ol",
              "items": [
                "Set the loop region to cover the whole song, and extend it a little past the last note so reverb and delay tails are not cut off. Dragging the loop's top-right handle in the ruler is the quick way to do this.",
                "Check Song > Song Information and fill in artist, title, year, and other metadata; these tags travel with the exported file.",
                "Press Ctrl+E (Song > Export Mixdown).",
                "Choose the location and file name (it defaults to the song name), then the format, resolution, and sample rate — WAV at 24-bit for a master, MP3 only when a small file is the goal. Publishing options can send the result to Notion or SoundCloud if those accounts are linked.",
                "Choose the range: Between Loop for your loop region, Between Start and End Marker, Between Each Marker to render separate files between consecutive markers (handy for splitting a live recording into songs), or Between Selected Markers for one specific span. The dialog shows the resulting duration.",
                "Leave real-time rendering off unless a plug-in misbehaves offline; offline export runs faster than real time and shows its speed as it works. Click OK and then listen to the exported file outside Studio One before sending it anywhere."
              ]
            }
          ]
        },
        {
          "id": "ch10-s4",
          "num": "10.4",
          "title": "Exporting stems and multitracks",
          "blocks": [
            {
              "type": "p",
              "text": "\"Stems\" and \"multitracks\" are often used loosely, and the difference matters to whoever receives your files. Multitracks are individual sounds (kick, snare, each vocal). Stems are grouped submixes (all drums, all backing vocals) — in Studio One terms, usually your buses. Ask the mixing engineer which they want before exporting."
            },
            {
              "type": "ol",
              "items": [
                "Set the loop region over the full song, again allowing room for effect tails, so every file starts and ends at the same point and lines up in any DAW.",
                "Press Ctrl+Shift+E (Song > Export Stems).",
                "Choose Tracks or Channels. Tracks exports one file per Arrange track — a multi-output drum instrument becomes a single combined file. Channels exports one file per console channel, so each drum output, bus, and FX channel gets its own file. That is why the Channels list is much longer.",
                "Understand what is printed. Exporting tracks includes send effects in each track's file; exporting channels gives the FX channel (your reverb) its own separate file. Bus processing is a trap: a compressor on the drum bus reacts to all drums together, so if you export individual tracks through that bus processing one at a time, it will not behave as it did in the mix. Exporting the buses themselves preserves the sound you actually approved.",
                "Use All / Active / None to select files quickly; Active skips muted or empty tracks. Manually ticking a muted channel overrides the mute for that export.",
                "Set location and file-name prefix, format and resolution (24-bit WAV at the song's sample rate is the usual delivery choice; confirm with the engineer), and the range options, which match the mixdown dialog.",
                "Decide on Split Mono and Keep Speaker Format deliberately: mono sources such as kick or a lead vocal do not need to become stereo files, and keeping speaker format preserves mono/stereo as it is in the session.",
                "If the engineer wants files without your processing, use the console's global inserts power button to bypass all channel inserts at once before exporting — but note that Mix FX are not switched by that button, so check those separately."
              ]
            }
          ]
        },
        {
          "id": "ch10-s5",
          "num": "10.5",
          "title": "Bouncing and transforming inside a song",
          "blocks": [
            {
              "type": "p",
              "text": "Bouncing prints audio to a new file within the session. The three flavors print different things, and confusing them causes \"where did my effect go?\" moments:"
            },
            {
              "type": "ol",
              "items": [
                "Bounce (Ctrl+B) consolidates selected events into one new event on the same track. It prints what belongs to the events themselves — event gain, gain envelope, fades, and edits — but not channel inserts, fader, or pan. Use it to tidy chopped edits into a single manageable event. The original files remain in the Pool (Browser > Pool), so you can drag an original back if needed. Grouping events with G is the non-destructive alternative: one container, still editable inside.",
                "Bounce to New Track (Ctrl+Alt+B) creates a new track with inserts printed. The variant Bounce to New Track (Keep Speaker Format) preserves mono instead of producing a stereo file from a mono source — assign it your own shortcut if you use it often. Bouncing is also how a dual-mono stereo track becomes a true mono file: switch the track to mono with its format button, then bounce.",
                "Transform to Rendered Audio (right-click the track header) freezes a whole track, inserts and instrument included, to save CPU. Keep Preserve Realtime State checked so you can revert, and allow extra tail time for reverb or delay that rings past the last event. A yellow dot marks a transformed track; right-click and choose Transform to Realtime Audio to get the original back. Buses can be transformed the same way."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "Ctrl+E (Export Mixdown) · Ctrl+Shift+E (Export Stems) · Ctrl+B (Bounce) · Ctrl+Alt+B (Bounce to New Track) · G (group events) · F5 (Browser) · main fader at 0 dB · loop extended past effect tails before any export."
      ],
      "exercise": "Take a finished or nearly finished song. Set the loop past the reverb tail, fill in Song Information, and export a 24-bit WAV mixdown with Ctrl+E. Then press Ctrl+Shift+E and export twice: once as Tracks, once as Channels with only your buses selected. Compare the file lists and listen to how the reverb appears in each version. Finally, bounce one heavily processed track to a new track with Keep Speaker Format, mute the original, and confirm the printed version sounds identical.",
      "closingNote": "",
      "videoIds": [
        "jbudyrQvw9Q",
        "mQh8pAT3tbE",
        "S6mmXt4-CMY",
        "hjztzLKvJ3M",
        "DIYQ6dSrQUQ",
        "lC70ffoC_a0"
      ]
    },
    {
      "num": 11,
      "title": "Workflow Speed: Macros, Templates & Shortcuts",
      "pages": "pp. 43–46",
      "intro": [
        {
          "type": "p",
          "text": "Speed in a DAW is not about rushing; it is about removing the repetitive clicking between you and a musical decision. Studio One gives you four multipliers: macros that chain commands into one button or keystroke, templates that start every song already set up, keyboard shortcuts for the actions you perform hundreds of times, and small organizational aids — icons and notes — that stop you hunting through a dense session. The shortcut videos in this chapter are from versions 3 and 3.5, so treat individual keys as \"verify in 7.2\" rather than gospel; the macro and tips material is current."
        }
      ],
      "sections": [
        {
          "id": "ch11-s1",
          "num": "11.1",
          "title": "Macros: one button for a whole routine",
          "blocks": [
            {
              "type": "p",
              "text": "Any sequence you repeat — slice a loop and send it to Impact, bounce and normalize, add a track with your favorite chain — can become a macro. Quanta's example turns a drum loop into an Impact kit, a job that normally takes three separate commands."
            },
            {
              "type": "ol",
              "items": [
                "First do the job manually once, noting each step. In the example: select the loop, analyze it in the Bend panel to detect transients, split at bend markers, then send the slices to a new Impact.",
                "Open the Macro toolbar and click its gear icon, then choose Macro Organizer.",
                "Click New and give the macro a clear title (for example, \"Split to Impact\"), plus a group name and description. Good names matter: you can later search macros by title or group.",
                "In the command search field, type part of a command name (\"detect,\" then \"split,\" then \"send\"), and double-click each result to add it to the macro's command list, in order. Select a command and use the reorder controls if you added one out of sequence.",
                "Save the macro, then assign it a keyboard shortcut from the organizer. If your first choice is already taken (Shift+B was, in the video), Studio One tells you; pick a free combination such as Shift+Y and click Assign.",
                "Test it on a fresh event: select the loop, press your shortcut, and the whole routine runs at once."
              ]
            },
            {
              "type": "subhead",
              "text": "For mouse-driven work, macros can also live as buttons:"
            },
            {
              "type": "ol",
              "items": [
                "In the Macro toolbar, use the gear menu to add a new page and rename it for the job (for example, \"Slicing\").",
                "Right-click in the page to create a group, then right-click again to add a button.",
                "Right-click the button and assign your macro to it. Repeat for related routines — sending slices to Sample One at different resolutions is a natural set.",
                "Remove groups or pages from the same right-click and gear menus when they stop earning their space. A related speed tool from the tips video is the Macro Controls section in the Channel Editor: knobs, buttons, and XY pads that can each drive several parameters at once — one knob turning a compressor's input and another plug-in's drive together, for instance. Assign parameters by dragging or double-clicking them into the macro control, pin the editor so it stays open, and clear assignments from its wrench menu."
              ]
            }
          ]
        },
        {
          "id": "ch11-s2",
          "num": "11.2",
          "title": "Templates: start every song already set up",
          "blocks": [
            {
              "type": "p",
              "text": "If you reach for the same instruments, buses, and master chain every time, build that once as a template. The detailed video is from version 4.5; the New Song dialog layout has evolved since, but the idea is unchanged."
            },
            {
              "type": "ol",
              "items": [
                "Look at what ships with Studio One first: in the New Song dialog, the Styles tab holds PreSonus templates (band recording, rock band, and similar) with tracks, routing, and effects already loaded, and the Interfaces tab holds setups matched to specific audio interfaces. Opening one and inspecting it is a free lesson in session organization.",
                "To build your own, start from an empty song at your usual sample rate.",
                "Add your regular instruments and choose their presets, set up multi-output routing (for example, Impact pads on separate mono channels feeding a drum bus with your go-to compressor), create your usual buses and FX channels, and load your standard main-output chain.",
                "Save it as a template (File > Save As Template) and write a short description; the description is shown when you browse templates later.",
                "Create a new song and choose your template from the User tab. Routing, presets, and channel setup are restored in detail, down to which preset each instrument had loaded.",
                "To delete a template, select it in the New Song dialog, right-click, choose Show in Explorer (Finder on Mac), and delete the template files there. Keep templates lean: a template that loads twenty instruments you might not use slows down every new song. One recording template and one production template usually beats a single everything template."
              ]
            }
          ]
        },
        {
          "id": "ch11-s3",
          "num": "11.3",
          "title": "Shortcuts worth memorizing",
          "blocks": [
            {
              "type": "p",
              "text": "Learn these in small batches, using each until it is automatic. Because the source videos are older, confirm any key that does not respond in Options > General > Keyboard Shortcuts, where you can also reassign keys and add your own (for example, for Bounce to New Track, Keep Speaker Format)."
            },
            {
              "type": "subhead",
              "text": "Transport and navigation"
            },
            {
              "type": "ul",
              "items": [
                "Spacebar — start/stop playback. On the numeric keypad, Enter plays, 0 stops (press again to return to the start position, again for the song beginning), and Num * (asterisk) starts recording.",
                "E / W — zoom in/out horizontally. Shift+E / Shift+W — expand/shrink track height.",
                "P — set the loop to the current selection (Shift+P in older versions); / toggles the loop on and off. Numpad 1 and 2 jump to loop start and end. Ctrl+Alt+P makes the loop follow your selection.",
                "F2 — Editor. F3 — Mix Console. F5 — Browser. Ctrl+, — Options, for audio device and MIDI settings."
              ]
            },
            {
              "type": "subhead",
              "text": "Tracks and editing"
            },
            {
              "type": "ul",
              "items": [
                "T — Add Tracks dialog. Shift+T — remove selected tracks.",
                "R — arm selected track for recording. U — toggle monitoring.",
                "1–7 — Arrow, Range, Split, Eraser, Paint, Mute, and Listen tools (in the Editor the numbering shifts because there is no Range tool; check the toolbar).",
                "X — create a crossfade between overlapping events. G — group selected events. Shift+M — mute/unmute a selected event or part.",
                "Q — quantize the selected event or notes; Alt+Q quantizes audio against its bend markers.",
                "Ctrl+B — bounce. Ctrl+D — deselect. Ctrl+Z — undo.",
                "Caps Lock — open the QWERTY (computer keyboard) instrument for the selected track when no MIDI keyboard is handy.",
                "In the console, [ and ] move between channels. Alt+Page Up / Page Down steps through presets of the focused instrument."
              ]
            }
          ]
        },
        {
          "id": "ch11-s4",
          "num": "11.4",
          "title": "Customize the workspace, icons, and notes",
          "blocks": [
            {
              "type": "p",
              "text": "The 25-features tips video is largely about making Studio One show only what you use:"
            },
            {
              "type": "ol",
              "items": [
                "Toolbar, transport, and Inspector layouts. Use the drop-downs at the ends of these areas to switch between complete, basic, minimal, and audio-editing layouts, tick exactly the buttons you want, and save your own layout with the paper (store preset) icon. Rename or delete saved layouts from the same menu.",
                "Wrench menus everywhere. The track column and console each have a wrench menu controlling colorizing, visibility linking, input controls, and which components are shown. When something looks wrong or missing, check the wrench before assuming a feature was removed.",
                "Global tracks. The Arrange view can show marker, lyric, video, time-signature, chord, and tempo tracks. On the tempo track, click + to add a point, then type a new BPM value to create tempo changes across the song.",
                "Track and channel icons. In the track column's wrench menu, enable Track Icons, click the empty field beside a track, and pick an icon by category (drums, vocals, woodwinds, and so on). In the console's wrench menu, Channel Icons does the same at the bottom of each strip, and the Channel Editor has a third spot for the same icon. Icons stay in sync between views; click an icon and choose Reset to remove it. In a 60-track session, a singer or drum-pad glyph is faster than reading names.",
                "Notes. Enable Show Track Notes in the track wrench menu to type directly beside each track — microphone used, hardware settings, a take to revisit. Channel Notes in the console wrench menu shows the same text, and Song > Song Information gathers track notes, whole-song notes, and metadata in one larger window. Future-you, reopening the song in three months, is the audience."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "Macro Organizer via the Macro toolbar gear icon · File > Save As Template · Spacebar, T, R, U, E/W, Shift+E/W, 1–7, X, G, Shift+M, Q, Ctrl+B, Ctrl+, · verify older keys in Options > General > Keyboard Shortcuts."
      ],
      "exercise": "Pick one routine you did by hand this week and turn it into a macro with a shortcut, then use it three times. Next, build a small template — your usual instrument or vocal chain, one reverb FX channel, one bus, your main-output plug-ins — save it with a description, and start a throwaway song from it to confirm everything loads. Finally, add icons and a one-line note to every track in that song, and practice five shortcuts from the list above until you stop reaching for the mouse.",
      "closingNote": "",
      "videoIds": [
        "sQR_8IXf0YI",
        "8G2U_nFDqBM",
        "33izYf42VqU",
        "0Wc17SIXJY4",
        "q574BvipaVs",
        "n5dEFsZKrM4",
        "Pztxgaiy22o"
      ]
    },
    {
      "num": 12,
      "title": "Troubleshooting",
      "pages": "pp. 47–50",
      "intro": [
        {
          "type": "p",
          "text": "Most Studio One problems are not crashes; they are a single switch, routing choice, or setting quietly doing exactly what it was told to do. The fastest fix is almost always to trace the signal path in order and find the first place it stops. This chapter gives you that checklist for the common cases: a MIDI keyboard that makes no sound, the disconnected-device message at launch, Windows Audio without an interface, undoing a mess with Edit History, and cleaning up unused files safely. It ends with a short list of \"mystery\" behaviors from earlier chapters that are features, not faults."
        }
      ],
      "sections": [
        {
          "id": "ch12-s1",
          "num": "12.1",
          "title": "MIDI keyboard connected, but no sound",
          "blocks": [
            {
              "type": "p",
              "text": "Work from the outside in, and change one thing at a time:"
            },
            {
              "type": "ol",
              "items": [
                "Is MIDI reaching Studio One? Look at the MIDI indicator at the left of the transport bar while you play. If the arrow lights, data is arriving. If it never lights, reseat the USB cable, try another port, and check the controller's own settings before touching Studio One.",
                "Is it reaching the track? Play and watch the meter on the instrument track. Activity there means MIDI is arriving at the track even if you hear nothing.",
                "Is monitoring on? The most common culprit: the track's monitor button is off, so the instrument is loaded but not listening live. Turn monitoring on (or arm the track, which usually enables it) and play again.",
                "Where is the track sending MIDI? The routing menus at the top of the track header show the input source and the destination instrument. If a second instrument exists in the song, the track may be pointed at that one instead of the instrument you are looking at. Point it back — and generally leave this menu alone unless you have a specific reason.",
                "Where is it receiving from? Keep the input set to All Inputs so any connected keyboard (and the Caps Lock QWERTY keyboard) can play the track. If a specific device is selected, other controllers will appear dead: their keys may light up in the virtual keyboard yet produce no sound.",
                "Is the instrument itself silenced? Check that the instrument is powered on and not bypassed. Both are easy to click accidentally and produce total silence with everything else looking correct.",
                "Read the actual messages. Click the word MIDI in the transport area to open the MIDI Monitor. Play a note and confirm you see note-on and note-off messages with the expected pitch. This separates \"no data\" from \"data arriving but not sounding,\" which are different problems with different fixes. A useful cross-check at any point: play back an existing audio track. If that sounds fine, your audio output path works and the fault is in the MIDI chain above."
              ]
            }
          ]
        },
        {
          "id": "ch12-s2",
          "num": "12.2",
          "title": "\"Disconnected MIDI device\" message at launch",
          "blocks": [
            {
              "type": "p",
              "text": "If you do not always keep your controller plugged in, Studio One may pause during startup to warn that a device is unavailable, and it will not finish loading until you answer. If that interruption annoys you, turn the warning off:"
            },
            {
              "type": "ol",
              "items": [
                "Press Ctrl+, to open Options.",
                "Go to the External Devices tab.",
                "At the bottom, deselect Notify me if devices are unavailable when Studio One starts.",
                "Click Apply, then OK. Studio One will now load straight to the Start Page whether or not the controller is connected. Remember you changed this: if a keyboard later seems missing, check that it is actually plugged in and listed under External Devices rather than waiting for a warning that no longer appears."
              ]
            }
          ]
        },
        {
          "id": "ch12-s3",
          "num": "12.3",
          "title": "Working with Windows Audio (no interface)",
          "blocks": [
            {
              "type": "p",
              "text": "Windows Audio is a workable fallback when you have no interface yet, are traveling, or want to record with a USB microphone — as long as you manage latency and device sharing deliberately."
            },
            {
              "type": "ol",
              "items": [
                "On the Start Page, click the audio device field at the bottom to open Audio Setup, and select Windows Audio from the device drop-down.",
                "Note the block size and sample rate shown there. Block size is latency: smaller means less delay between playing or singing and hearing yourself, but more strain on the CPU. Experiment to find the lowest setting that plays back cleanly on your machine.",
                "Click Control Panel for the detailed Windows Audio settings. Lower the latency there, and consider Exclusive Mode, which can reduce latency further — at the cost of other applications not sharing the device.",
                "Under playback devices, choose where sound comes out; an interface can even be selected here and passed through Windows Audio. Under recording devices, tick the inputs you want available — this is where a USB microphone appears. Manage Audio Devices opens the Windows sound settings if you need them.",
                "Back in Audio Setup, enable Release audio device in background if you want other apps (a browser playing a tutorial, for example) to use audio while Studio One is open. Leave it off if you would rather Studio One keep exclusive control.",
                "In the song, add a track with T, record-arm it, and choose the correct input from the track's input menu if it did not default to your USB mic. Use Audio I/O Setup to review which inputs Windows Audio is exposing.",
                "Expect some monitoring delay, especially through built-in laptop microphones. If the delay distracts you while recording, turn track monitoring off and listen to yourself acoustically or through the device's own path, then judge the take on playback."
              ]
            }
          ]
        },
        {
          "id": "ch12-s4",
          "num": "12.4",
          "title": "Undoing a mess: Edit History",
          "blocks": [
            {
              "type": "p",
              "text": "Ctrl+Z undoes one action at a time, which is painful after a few minutes of experiments you want to abandon. Edit History shows the whole list:"
            },
            {
              "type": "ol",
              "items": [
                "Go to Edit > History.",
                "Review the actions recorded since the song was opened — moves, fades, edits, and adjustments in order.",
                "Drag the blue bar in the list up to undo many actions at once, watching the song revert as you drag; drag it back down to redo them. One limit to know: the history is per session. Once you save and close the song, it is cleared, and reopening starts a fresh history. So use Edit History to rescue work in progress, but do not rely on it as a version archive — save alternate versions of important songs under new names."
              ]
            }
          ]
        },
        {
          "id": "ch12-s5",
          "num": "12.5",
          "title": "Removing unused audio files",
          "blocks": [
            {
              "type": "p",
              "text": "Deleting an event from the Arrange view does not delete its file. The recording stays in the song's Pool and on your hard drive, ready to drag back — which is reassuring while you work and wasteful once you are finished. Many discarded takes add up to real disk space over a year of songs."
            },
            {
              "type": "ol",
              "items": [
                "When the song is truly finished and you are certain you will not reach for alternate takes, open the Browser and go to the Pool tab.",
                "Right-click in the Pool and choose Remove Unused Audio Files. The dialog lists files in the Pool that are not used in the arrangement; deselect anything you want to keep.",
                "Click Yes to remove them from the Pool only. The files remain in the song's Media folder on disk, so this step is reversible by re-importing.",
                "To reclaim the space as well, repeat the command and tick Delete files permanently before confirming. This removes the files from the Pool and the hard drive, with no undo.",
                "Verify in Explorer or Finder that the Media folder shrank as expected. Treat permanent deletion as a finishing step, not housekeeping during production — and keep a backup of the song folder before doing it on anything you care about."
              ]
            }
          ]
        },
        {
          "id": "ch12-s6",
          "num": "12.6",
          "title": "Mystery behaviors that are actually features",
          "blocks": [
            {
              "type": "p",
              "text": "Before reinstalling anything, check this list of earlier-chapter settings that commonly masquerade as bugs:"
            },
            {
              "type": "ul",
              "items": [
                "A channel keeps playing while others are soloed — it is in Solo Safe (green S; Shift+click S to toggle), as FX channels are by default.",
                "Faders are green and control the wrong thing — Fader Flip is on, so faders are adjusting send levels.",
                "One channel's meter looks different — that track is record-armed or monitoring, which switches its meter style.",
                "Hiding a console channel hid its track too — Link Visibility of Track List and Console is enabled in the Channel List wrench menu.",
                "A recalled scene kept your new plug-ins — inserts were not ticked in the scene's Recall Options when it was saved.",
                "Automation plays but will not record, or records over itself — check the lane mode: Read for playback, Touch or Latch for recording moves, then back to Read.",
                "An export chops the reverb tail — the loop region ended at the last note; extend it before exporting.",
                "The CPU is struggling — transform heavy tracks to rendered audio (Chapter 10) instead of deleting plug-ins you like."
              ]
            }
          ]
        }
      ],
      "shortcuts": [
        "Ctrl+, (Options; External Devices and Audio Setup) · click \"MIDI\" in the transport for the MIDI Monitor · Edit > History · Browser > Pool, right-click > Remove Unused Audio Files · T (Add Tracks)."
      ],
      "exercise": "Run a deliberate fault drill on a copy of a song. Turn track monitoring off and confirm the silence, then find it with the checklist in 12.1. Set the track input to a specific device and try the Caps Lock keyboard, then restore All Inputs. Open the MIDI Monitor and identify note-on and note-off messages. Make ten random edits, then undo them all at once by dragging the Edit History bar. Finally, delete an event, confirm its file is still in the Pool, and remove it from the Pool only — checking that the file still exists in the Media folder afterward.",
      "closingNote": "Studio One's story has moved on since these videos: Fender Studio Pro 8 now exists as the successor to Studio One Pro 7. This guide deliberately targets version 7 / 7.2, which is what the linked Quanta tutorials teach and what the steps above describe. If you upgrade later, expect the core workflow — console, gain staging, automation, Project Page, stems, macros — to feel familiar, but verify menu locations and shortcuts against the new version rather than assuming every click lands in the same place.",
      "videoIds": [
        "Ql4gKkAJCuI",
        "rx4mwC79FnE",
        "R3dqofKVuYM",
        "4TP0pZ8XNyo",
        "q_C0iRfW4G8"
      ]
    }
  ],
  "videos": [
    {
      "id": "DKvM0vCnD94",
      "title": "Learn Studio One 7.2 | Interface Layout & Navigation | In-Depth",
      "duration": "44:24",
      "minutes": 44.4,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=DKvM0vCnD94",
      "chapters": [
        2
      ],
      "days": []
    },
    {
      "id": "4cmTaC1UQwA",
      "title": "Learn Studio One 7.2 | Audio Routing Explained",
      "duration": "10:01",
      "minutes": 10.0,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=4cmTaC1UQwA",
      "chapters": [
        1
      ],
      "days": []
    },
    {
      "id": "R3dqofKVuYM",
      "title": "Learn Studio One 7.2 | Using Windows Audio",
      "duration": "5:47",
      "minutes": 5.8,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=R3dqofKVuYM",
      "chapters": [
        1,
        12
      ],
      "days": []
    },
    {
      "id": "DpS4384GVag",
      "title": "Learn Studio One 7.2 | MIDI Routing",
      "duration": "10:28",
      "minutes": 10.5,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=DpS4384GVag",
      "chapters": [
        1
      ],
      "days": []
    },
    {
      "id": "2rcRQC2lR4A",
      "title": "Studio One 7.2 Quick Tip | Using Input Quantize",
      "duration": "3:28",
      "minutes": 3.5,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=2rcRQC2lR4A",
      "chapters": [
        7
      ],
      "days": []
    },
    {
      "id": "7npGMuAEpBM",
      "title": "Learn Studio One 7.2 | Sorting Your Plugins",
      "duration": "6:56",
      "minutes": 6.9,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=7npGMuAEpBM",
      "chapters": [
        8
      ],
      "days": []
    },
    {
      "id": "3W5yLI04FUc",
      "title": "Studio One 7 Quick Tip | Add Peak Level Readings To Mix Channels",
      "duration": "2:48",
      "minutes": 2.8,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=3W5yLI04FUc",
      "chapters": [
        9
      ],
      "days": []
    },
    {
      "id": "fgm9mXyVFEI",
      "title": "Studio One 7 Quick Tip | Why Your Arrow Tool Behaves Strangely",
      "duration": "3:38",
      "minutes": 3.6,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=fgm9mXyVFEI",
      "chapters": [
        2
      ],
      "days": []
    },
    {
      "id": "WXx4_e94AuQ",
      "title": "Learn Studio One 7 | Transposing Audio",
      "duration": "11:28",
      "minutes": 11.5,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=WXx4_e94AuQ",
      "chapters": [
        7
      ],
      "days": []
    },
    {
      "id": "jbudyrQvw9Q",
      "title": "Learn Studio One 7 | Mastering the Included Tools",
      "duration": "18:47",
      "minutes": 18.8,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=jbudyrQvw9Q",
      "chapters": [
        10
      ],
      "days": []
    },
    {
      "id": "18TSqr9mN40",
      "title": "Learn Studio One 7 | Using the Scale Panel",
      "duration": "6:34",
      "minutes": 6.6,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=18TSqr9mN40",
      "chapters": [
        5
      ],
      "days": [
        2
      ]
    },
    {
      "id": "HbAC2PweDzs",
      "title": "Learn Studio One 7 | Understanding Quantize, Snap, and the Grid",
      "duration": "17:57",
      "minutes": 17.9,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=HbAC2PweDzs",
      "chapters": [
        7
      ],
      "days": []
    },
    {
      "id": "33izYf42VqU",
      "title": "Learn Studio One 7 | Cool Tips & Tricks to Know! | 25+ Features Covered",
      "duration": "44:28",
      "minutes": 44.5,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=33izYf42VqU",
      "chapters": [
        11
      ],
      "days": []
    },
    {
      "id": "sQR_8IXf0YI",
      "title": "Learn Studio One 7.2 | Adding Macros for Speed",
      "duration": "8:00",
      "minutes": 8.0,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=sQR_8IXf0YI",
      "chapters": [
        11
      ],
      "days": []
    },
    {
      "id": "V425fl3Gges",
      "title": "Learn Studio One 7.2 | MIDI Keyboard Setup",
      "duration": "10:33",
      "minutes": 10.6,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=V425fl3Gges",
      "chapters": [
        1
      ],
      "days": [
        1
      ]
    },
    {
      "id": "Kc0Ez1k2-EU",
      "title": "Learn Studio One 7.2 | Setting Levels/Gain | In-Depth",
      "duration": "32:39",
      "minutes": 32.6,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=Kc0Ez1k2-EU",
      "chapters": [
        9
      ],
      "days": [
        6
      ]
    },
    {
      "id": "ZugkC2C6EpA",
      "title": "Learn Studio One 7.2 | Drum Programming for Beginners | In-Depth",
      "duration": "42:19",
      "minutes": 42.3,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=ZugkC2C6EpA",
      "chapters": [
        6
      ],
      "days": [
        1
      ]
    },
    {
      "id": "1cBhYbiZmCQ",
      "title": "Learn Studio One 7.2 | Filtering Mix Console Channels",
      "duration": "5:50",
      "minutes": 5.8,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=1cBhYbiZmCQ",
      "chapters": [
        9
      ],
      "days": []
    },
    {
      "id": "02DL3NSc4T4",
      "title": "Learn Studio One 7.2 | Using the Included Virtual Instruments",
      "duration": "33:30",
      "minutes": 33.5,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=02DL3NSc4T4",
      "chapters": [
        5
      ],
      "days": [
        2
      ]
    },
    {
      "id": "DIYQ6dSrQUQ",
      "title": "Learn Studio One 7.2 | Bouncing Audio | In-Depth",
      "duration": "10:55",
      "minutes": 10.9,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=DIYQ6dSrQUQ",
      "chapters": [
        10
      ],
      "days": [
        7
      ]
    },
    {
      "id": "q_C0iRfW4G8",
      "title": "Studio One 7.2 Quick Tip | Removing Unused Audio Files",
      "duration": "3:55",
      "minutes": 3.9,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=q_C0iRfW4G8",
      "chapters": [
        12
      ],
      "days": []
    },
    {
      "id": "zB7GhO0cuEg",
      "title": "Learn Studio One 7.2 | Using Mix Console Scenes",
      "duration": "7:20",
      "minutes": 7.3,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=zB7GhO0cuEg",
      "chapters": [
        9
      ],
      "days": []
    },
    {
      "id": "gsKDDKiI36k",
      "title": "Learn Studio One 7.2 | Transport Controls | In-Depth",
      "duration": "17:40",
      "minutes": 17.7,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=gsKDDKiI36k",
      "chapters": [
        2
      ],
      "days": []
    },
    {
      "id": "tyKqMVp2V7U",
      "title": "Learn Studio One 7.2 | Setting Loop Regions",
      "duration": "9:27",
      "minutes": 9.4,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=tyKqMVp2V7U",
      "chapters": [
        2
      ],
      "days": []
    },
    {
      "id": "l4TMXidUvXE",
      "title": "Learn Studio One 7.2 | Recording Virtual Instruments",
      "duration": "22:08",
      "minutes": 22.1,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=l4TMXidUvXE",
      "chapters": [
        5
      ],
      "days": [
        2
      ]
    },
    {
      "id": "Re1ADi7t06c",
      "title": "Learn Studio One 7.2 | How to Record Audio | In-Depth",
      "duration": "19:01",
      "minutes": 19.0,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=Re1ADi7t06c",
      "chapters": [
        4
      ],
      "days": [
        4
      ]
    },
    {
      "id": "t5wYLIt-Crk",
      "title": "Studio One 7.2 Quick Tip | New Auto Scroll Functionality",
      "duration": "2:17",
      "minutes": 2.3,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=t5wYLIt-Crk",
      "chapters": [
        2,
        3
      ],
      "days": []
    },
    {
      "id": "zS8ZIpbCPF0",
      "title": "Learn Studio One 7.2 | Impact Trigger Modes for Beat Making",
      "duration": "13:12",
      "minutes": 13.2,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=zS8ZIpbCPF0",
      "chapters": [
        6
      ],
      "days": []
    },
    {
      "id": "gwZMluDRa9Y",
      "title": "Studio One 7.2 Quick Tip | Adding & Removing Empty Bars",
      "duration": "3:32",
      "minutes": 3.5,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=gwZMluDRa9Y",
      "chapters": [
        3
      ],
      "days": [
        3
      ]
    },
    {
      "id": "OwEw-nUX7Ew",
      "title": "Learn Studio One 7.2 | Using the Start Page | In-Depth",
      "duration": "13:13",
      "minutes": 13.2,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=OwEw-nUX7Ew",
      "chapters": [
        2,
        3
      ],
      "days": []
    },
    {
      "id": "rx4mwC79FnE",
      "title": "Studio One 7.2 Quick Tip | Stop this MIDI Error Message! (Disconnected MIDI Device)",
      "duration": "1:25",
      "minutes": 1.4,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=rx4mwC79FnE",
      "chapters": [
        12
      ],
      "days": []
    },
    {
      "id": "n5dEFsZKrM4",
      "title": "Studio One 7.2 Quick Tip | Adding Instrument Icons to Tracks & Channels",
      "duration": "2:59",
      "minutes": 3.0,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=n5dEFsZKrM4",
      "chapters": [
        11
      ],
      "days": []
    },
    {
      "id": "Pztxgaiy22o",
      "title": "Studio One 7.2 Quick Tip | Adding Track, Channel & Song Notes",
      "duration": "2:48",
      "minutes": 2.8,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=Pztxgaiy22o",
      "chapters": [
        11
      ],
      "days": []
    },
    {
      "id": "xsW73JmqltQ",
      "title": "Studio One 7.2 Quick Tip | Extracting Audio from Video Files",
      "duration": "3:14",
      "minutes": 3.2,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=xsW73JmqltQ",
      "chapters": [
        4
      ],
      "days": []
    },
    {
      "id": "Jd94-O55coY",
      "title": "Your Recordings Are More Important Than Your Mix???",
      "duration": "21:48",
      "minutes": 21.8,
      "version": "General",
      "url": "https://www.youtube.com/watch?v=Jd94-O55coY",
      "chapters": [
        4
      ],
      "days": [
        4
      ]
    },
    {
      "id": "JSB4fllxLjE",
      "title": "Learn Studio One 7 | Saving & Managing FX Chains",
      "duration": "6:08",
      "minutes": 6.1,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=JSB4fllxLjE",
      "chapters": [
        8
      ],
      "days": [
        5
      ]
    },
    {
      "id": "Qm9yx-irgOI",
      "title": "Learn Studio One 7 | Quantizing Audio | Correcting Audio Timing in Recordings",
      "duration": "9:35",
      "minutes": 9.6,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=Qm9yx-irgOI",
      "chapters": [
        7
      ],
      "days": [
        5
      ]
    },
    {
      "id": "zJosTmmJKZQ",
      "title": "Setting Up the Akai MPK Mini MK3 in Studio One 7 | In-Depth",
      "duration": "14:36",
      "minutes": 14.6,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=zJosTmmJKZQ",
      "chapters": [
        1
      ],
      "days": []
    },
    {
      "id": "8c3GFn7Gb8A",
      "title": "Learn Studio One 7 | Play Virtual Instruments With Your Computer Keyboard",
      "duration": "4:56",
      "minutes": 4.9,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=8c3GFn7Gb8A",
      "chapters": [
        5
      ],
      "days": []
    },
    {
      "id": "Ql4gKkAJCuI",
      "title": "Learn Studio One 7 | Troubleshooting MIDI | No Sound",
      "duration": "7:34",
      "minutes": 7.6,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=Ql4gKkAJCuI",
      "chapters": [
        12
      ],
      "days": []
    },
    {
      "id": "-lLUZb7Npqg",
      "title": "Learn Studio One 7 | Know these Settings!!",
      "duration": "20:13",
      "minutes": 20.2,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=-lLUZb7Npqg",
      "chapters": [
        1
      ],
      "days": [
        1
      ]
    },
    {
      "id": "uMCcJ11hkE4",
      "title": "Learn Studio One 7 | Working With Effects | In-Depth",
      "duration": "30:01",
      "minutes": 30.0,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=uMCcJ11hkE4",
      "chapters": [
        8
      ],
      "days": [
        5
      ]
    },
    {
      "id": "CsOmaqhtkQc",
      "title": "Learn Studio One 7 | New Browser Features",
      "duration": "5:16",
      "minutes": 5.3,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=CsOmaqhtkQc",
      "chapters": [
        2
      ],
      "days": []
    },
    {
      "id": "hjztzLKvJ3M",
      "title": "Learn Studio One 7 | How to Export Stems | In-Depth",
      "duration": "13:52",
      "minutes": 13.9,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=hjztzLKvJ3M",
      "chapters": [
        10
      ],
      "days": [
        7
      ]
    },
    {
      "id": "xNhQlJyPOQg",
      "title": "Learn Studio One 7 | Mix Console Secrets!",
      "duration": "18:01",
      "minutes": 18.0,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=xNhQlJyPOQg",
      "chapters": [
        9
      ],
      "days": [
        6
      ]
    },
    {
      "id": "5umfo0zBFVw",
      "title": "Presonus Studio One 7 | The Complete Beginners Guide (Full Tutorial)",
      "duration": "1:30:12",
      "minutes": 90.2,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=5umfo0zBFVw",
      "chapters": [
        3
      ],
      "days": []
    },
    {
      "id": "7bjny1u6U2s",
      "title": "Learn Studio One 7 | MIDI Note Color & View Options",
      "duration": "8:33",
      "minutes": 8.6,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=7bjny1u6U2s",
      "chapters": [
        7
      ],
      "days": []
    },
    {
      "id": "VWV56QMvMHQ",
      "title": "Learn Studio One 7 | Impact New Features",
      "duration": "13:39",
      "minutes": 13.7,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=VWV56QMvMHQ",
      "chapters": [
        6
      ],
      "days": [
        3
      ]
    },
    {
      "id": "zZhHIWB0nm8",
      "title": "Learn Studio One 7 | Using Global Transpose",
      "duration": "8:19",
      "minutes": 8.3,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=zZhHIWB0nm8",
      "chapters": [
        5
      ],
      "days": []
    },
    {
      "id": "yQDLj_uZOyA",
      "title": "Learn Studio One 7 | Using Stem Separation",
      "duration": "7:17",
      "minutes": 7.3,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=yQDLj_uZOyA",
      "chapters": [
        8
      ],
      "days": []
    },
    {
      "id": "qVy1XRauguY",
      "title": "Learn Studio One 7 | The Loop Tool | In-Depth",
      "duration": "8:34",
      "minutes": 8.6,
      "version": "7",
      "url": "https://www.youtube.com/watch?v=qVy1XRauguY",
      "chapters": [
        6
      ],
      "days": [
        3
      ]
    },
    {
      "id": "gvLJr3sGHJA",
      "title": "Learn Studio One 6.6 | Understanding Layers & Comping | In-Depth",
      "duration": "28:18",
      "minutes": 28.3,
      "version": "6.6",
      "url": "https://www.youtube.com/watch?v=gvLJr3sGHJA",
      "chapters": [
        4
      ],
      "days": [
        4
      ]
    },
    {
      "id": "1TjWuEJnPts",
      "title": "Learn Studio One 6.6 | MIDI Editing | In-Depth",
      "duration": "37:32",
      "minutes": 37.5,
      "version": "6.6",
      "url": "https://www.youtube.com/watch?v=1TjWuEJnPts",
      "chapters": [
        7
      ],
      "days": []
    },
    {
      "id": "YYLTe3vjmZ4",
      "title": "Learn Studio One 6.6 | Audio Editing | In-Depth",
      "duration": "25:14",
      "minutes": 25.2,
      "version": "6.6",
      "url": "https://www.youtube.com/watch?v=YYLTe3vjmZ4",
      "chapters": [
        7
      ],
      "days": []
    },
    {
      "id": "mQh8pAT3tbE",
      "title": "Learn Studio One 5.5 | The Project Page | Listen Bus, Gain Envelope & Automation",
      "duration": "12:21",
      "minutes": 12.3,
      "version": "5.5",
      "url": "https://www.youtube.com/watch?v=mQh8pAT3tbE",
      "chapters": [
        10
      ],
      "days": []
    },
    {
      "id": "ngUOMfyyfrM",
      "title": "Learn Studio One 5.5 | Using Automation | In-Depth",
      "duration": "25:23",
      "minutes": 25.4,
      "version": "5.5",
      "url": "https://www.youtube.com/watch?v=ngUOMfyyfrM",
      "chapters": [
        9
      ],
      "days": [
        6
      ]
    },
    {
      "id": "8G2U_nFDqBM",
      "title": "Learn Presonus Studio One 4.5 | Working With Templates - In Depth",
      "duration": "10:49",
      "minutes": 10.8,
      "version": "4.5",
      "url": "https://www.youtube.com/watch?v=8G2U_nFDqBM",
      "chapters": [
        11
      ],
      "days": [
        7
      ]
    },
    {
      "id": "lC70ffoC_a0",
      "title": "Learn Studio One 4 | Exporting Songs & Stems - In Depth",
      "duration": "11:18",
      "minutes": 11.3,
      "version": "4",
      "url": "https://www.youtube.com/watch?v=lC70ffoC_a0",
      "chapters": [
        10
      ],
      "days": []
    },
    {
      "id": "0Wc17SIXJY4",
      "title": "Learn Studio One 3.5 | Keyboard Shortcuts for Productivity - Part II",
      "duration": "16:00",
      "minutes": 16.0,
      "version": "3.5",
      "url": "https://www.youtube.com/watch?v=0Wc17SIXJY4",
      "chapters": [
        11
      ],
      "days": []
    },
    {
      "id": "S6mmXt4-CMY",
      "title": "Learn Studio One 3 | Project Page Overview",
      "duration": "8:45",
      "minutes": 8.8,
      "version": "3",
      "url": "https://www.youtube.com/watch?v=S6mmXt4-CMY",
      "chapters": [
        10
      ],
      "days": []
    },
    {
      "id": "q574BvipaVs",
      "title": "Learn Studio One 3 | Keyboard Shortcuts for Productivity - Part I",
      "duration": "15:48",
      "minutes": 15.8,
      "version": "3",
      "url": "https://www.youtube.com/watch?v=q574BvipaVs",
      "chapters": [
        11
      ],
      "days": []
    },
    {
      "id": "4TP0pZ8XNyo",
      "title": "Studio One 7.2 Quick Tip | Using Edit History to Undo Actions",
      "duration": "3:09",
      "minutes": 3.1,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=4TP0pZ8XNyo",
      "chapters": [
        12
      ],
      "days": []
    },
    {
      "id": "2svFYWzRmJM",
      "title": "Studio One 7.2 Quick Tip | Using Solo Safe",
      "duration": "3:09",
      "minutes": 3.1,
      "version": "7.2",
      "url": "https://www.youtube.com/watch?v=2svFYWzRmJM",
      "chapters": [
        9
      ],
      "days": []
    }
  ],
  "challengeDays": [
    {
      "day": 1,
      "title": "Set Up and Lay the Beat",
      "subtitle": "Working setup + a 4-bar drum groove",
      "goal": "A saved song, a working setup you trust, and a four-bar drum groove you can nod your head to. Drums first, because everything else this week hangs on the groove.",
      "guideChapters": [
        1,
        2,
        3,
        6
      ],
      "bounceFile": "Day1.mp3",
      "deliverable": "A saved, reopenable song with a four-bar drum groove (plus a sparser verse variant) looping cleanly at your chosen tempo.",
      "doneWhen": "You can press play, walk to the other side of the room, and the groove still makes you nod — and the song reopens from the Start Page with everything intact.",
      "videoIds": [
        "ZugkC2C6EpA",
        "V425fl3Gges",
        "-lLUZb7Npqg"
      ],
      "blocks": [
        {
          "id": "d1-b1",
          "title": "Block 1 — Setup that stays set up",
          "minutes": 20,
          "steps": [
            "Open Studio One and press Ctrl+, for Options. On the Audio Setup page, choose your interface (or Windows Audio if you have no interface yet) and set the block size to 128 or 256 — small enough to play without noticeable delay.",
            "Open Audio I/O Setup and name your inputs in plain words (\"Mic\", \"Guitar\", \"Stereo In\") so future-you never guesses. (Guide Ch. 1, §1.3)",
            "Register your MIDI keyboard under External Devices (Guide Ch. 1, §1.5). No keyboard? Caps Lock turns your computer keyboard into one — that is enough for this week.",
            "Turn on the two settings from Guide §1.8 that prevent future headaches: ask about copying external files when saving, and check Stretch Audio Files to Tempo in the New Song dialogue.",
            "Quick proof of life: add a mono audio track (T), arm it, and record ten seconds of speech or clapping. Play it back. If you hear yourself, your setup works. Delete the test event; keep the confidence."
          ]
        },
        {
          "id": "d1-b2",
          "title": "Block 2 — Create the song",
          "minutes": 10,
          "steps": [
            "Ctrl+N for a new song. Name it something you will not be embarrassed to export on Day 7 — a working title beats \"Song 47\".",
            "Set your chosen tempo in the transport (click and type, or tap on the word Tempo). Turn on the metronome and set a one-bar pre-count in its wrench menu.",
            "Leave two empty bars at the front. Pick-up notes and reverb tails need somewhere to live, and Guide §3.6 shows how to add or remove space later.",
            "Ctrl+S and save into the default Studio One folder so the Start Page can find it all week. Say yes to copying external files into the song folder."
          ]
        },
        {
          "id": "d1-b3",
          "title": "Block 3 — Program the beat in Impact XT",
          "minutes": 35,
          "steps": [
            "In the Browser, find an Impact XT kit that fits your reference track's mood and drag it onto the arrangement. A kit you like the sound of matters more than a kit that is technically complete.",
            "Create a four-bar pattern. Start with the skeleton every groove shares: kick on beats 1 and 3, snare or clap on 2 and 4, closed hat on every eighth note. Play it looped (P to loop the selection, / to switch the loop on).",
            "Now make it yours, one change at a time: move one kick a sixteenth early or late, drop the hat on one beat, add an open hat at the end of bar 4. Small moves, listened to in the loop, are how grooves happen.",
            "Vary the velocity of the hats — accents on the beat, ghost notes off it. Flat velocity is the number-one reason programmed drums sound programmed.",
            "Make a second, sparser pattern for the verse (kick and hat only, or half-time snare) and copy your main pattern for the chorus. You will arrange them properly on Day 3; today they just need to exist.",
            "Duplicate your best four bars with D so the loop runs eight bars without a seam."
          ]
        },
        {
          "id": "d1-b4",
          "title": "Block 4 — Save and bounce",
          "minutes": 10,
          "steps": [
            "Ctrl+S. Close the song and reopen it from the Start Page recent list. Hearing your beat come back exactly as left is the real end of Day 1.",
            "Export a rough mixdown (Ctrl+E) as Day1.mp3. It is only drums. That is fine. It is your drums."
          ]
        }
      ]
    },
    {
      "day": 2,
      "title": "Chords and Melody",
      "subtitle": "Chord progression + a melody on top",
      "goal": "Turn yesterday's beat into music — a chord progression that loops without getting boring, and a simple melody on top of it. By tonight you should be able to hum something.",
      "guideChapters": [
        5,
        7
      ],
      "bounceFile": "Day2.mp3",
      "deliverable": "An eight-bar loop of drums + chords + melody in a fixed key and tempo, with the melody recorded and trimmed to loop cleanly.",
      "doneWhen": "The loop plays four times through without you reaching for the mouse to fix anything, and you can hum the melody with the speakers off.",
      "videoIds": [
        "02DL3NSc4T4",
        "18TSqr9mN40",
        "l4TMXidUvXE"
      ],
      "blocks": [
        {
          "id": "d2-b1",
          "title": "Block 1 — Pick a sound and stay in key",
          "minutes": 15,
          "steps": [
            "Add an instrument track and load one of the included instruments (Guide Ch. 5 introduces them). A piano or electric piano is the honest choice for chords — it hides nothing, so if the progression works there, it works anywhere.",
            "Open the Scale panel and set your chosen key (Guide Ch. 5, \"Staying in key\"). With the scale active, the piano roll highlights the safe notes and your keyboard cannot easily wander off.",
            "Confirm your keyboard (or Caps Lock computer keyboard) plays the instrument and the MIDI activity arrow lights. No sound? Guide Ch. 12, §12.1 is the five-minute fix list."
          ]
        },
        {
          "id": "d2-b2",
          "title": "Block 2 — The chord progression",
          "minutes": 30,
          "steps": [
            "Use a progression that has carried a thousand songs, in your key: I–V–vi–IV (in C major: C – G – Am – F) or vi–IV–I–V (Am – F – C – G). One chord per bar, four bars, looped over yesterday's drums.",
            "Record it live if you can — whole notes or gentle half notes, through the pre-count, mistakes and all. Playing it in, even clumsily, gives the part a human pulse that drawing rarely does. Three takes maximum; pick the one with the best feel, not the fewest wrong notes.",
            "If live recording fights you today, draw the chords in the piano roll instead and use Input Quantize (IQ) or quantize after the fact (Q, Guide Ch. 7) to pull them onto the grid. A finished drawn part beats an abandoned live one.",
            "Listen to chords + drums together for a full minute. If the loop still feels good at bar 16, the progression is right. If it grates, change one chord — usually the third bar — and listen again."
          ]
        },
        {
          "id": "d2-b3",
          "title": "Block 3 — A melody you can hum",
          "minutes": 30,
          "steps": [
            "Add a second instrument track with a contrasting sound: a pluck, a soft synth lead, a music-box-ish preset. Contrast is what lets the ear separate melody from chords.",
            "Loop the four bars and improvise over the top with the scale panel keeping you safe. Do not record yet — just find two or three phrases you like. The melody rule for a first finished song: mostly stepwise, lots of repetition, one memorable leap.",
            "Record your best phrase. Then record an answer phrase that starts similarly and ends differently. Question, answer — that is a melody, not a noodle.",
            "Quantize lightly if the timing distracts (use partial Quantize Strength ~50–70% in the Quantize panel or Humanize after Q to keep human feel while fixing stumbles). Trim the part to exactly four or eight bars so it loops cleanly.",
            "Mute the melody and listen to chords + drums. Unmute. If the song feels like it arrives when the melody enters, you have your hook."
          ]
        },
        {
          "id": "d2-b4",
          "title": "Block 4 — Save and bounce",
          "minutes": 5,
          "steps": [
            "Ctrl+S, export Day2.mp3 (Ctrl+E), and hum the melody while you make tea. If you can still hum it tomorrow morning, it is a real melody."
          ]
        }
      ]
    },
    {
      "day": 3,
      "title": "Bass and Arrangement",
      "subtitle": "Bass line + full song structure",
      "goal": "Give the song its floor and its shape — a bass line that locks with the kick drum, and a full structure from first bar to last so Days 4–7 are about performing and polishing, not deciding.",
      "guideChapters": [
        3,
        5,
        6
      ],
      "bounceFile": "Day3.mp3",
      "deliverable": "A complete arrangement, intro to outro, with bass locking to the kick, markers naming every section, and a rough bounce you have heard on a second speaker.",
      "doneWhen": "You can press play at bar 1 and the song ends on its own — no looping, no \"and then it would…\" — and every section has a name on the marker track.",
      "videoIds": [
        "VWV56QMvMHQ",
        "qVy1XRauguY",
        "gwZMluDRa9Y"
      ],
      "blocks": [
        {
          "id": "d3-b1",
          "title": "Block 1 — The bass line",
          "minutes": 30,
          "steps": [
            "Add an instrument track with a bass sound — one of the included instruments has plenty. Keep it simple and round; fancy bass patches fight the kick.",
            "Play or draw the root note of each chord, in rhythm with the kick drum. Start with whole notes, then try the kick's exact rhythm, then a mix: root on beat 1, a fifth or octave bounce before the chord changes.",
            "The test is physical: bass and kick should feel like one instrument. If a bass note lands where the kick does not, it had better be on purpose.",
            "Keep the bass below the chords and out of the melody's way. If you cannot hear the melody anymore, the bass is too busy or too loud — simplify the rhythm before touching the volume."
          ]
        },
        {
          "id": "d3-b2",
          "title": "Block 2 — Map the whole song",
          "minutes": 30,
          "steps": [
            "Decide your structure and write it on the marker track (Guide §3.5): for example Intro (4 bars, drums + chords) → Verse (8, sparse drums, no melody) → Chorus (8, everything) → Verse (8) → Chorus (8) → Outro (4, strip back down). Roughly 40 bars — at 100 BPM that is about a minute and forty seconds.",
            "Build it by duplicating your eight-bar loop (D), copying with Ctrl+C / Ctrl+V at the playhead, and muting or deleting parts per section: melody out in the verse, sparse drum pattern in the verse, full kit in the chorus.",
            "Use Insert Silence and Delete Time (Guide §3.6) when a section needs room or the front of the song needs trimming — they move markers and automation correctly, which dragging does not.",
            "Add one transition trick at each chorus entrance: a drum fill (extra snare hits in the last bar), a bar of silence before the downbeat, or the open hat from Day 1. One trick, used consistently, sounds like intent.",
            "Colour-code your tracks by family (Guide §1.8) — drums one colour, chords another, bass, melody. From tomorrow on, you will navigate by colour."
          ]
        },
        {
          "id": "d3-b3",
          "title": "Block 3 — The car test, early",
          "minutes": 15,
          "steps": [
            "Play the whole arrangement top to bottom without touching anything. Note — on paper, not in the DAW — the two moments that bore you and the one moment that excites you. Boredom usually means a section is two bars too long; excitement usually means a part should come back sooner.",
            "Fix only the boredom: shorten a section or drop a part out for four bars. Contrast is arrangement's whole job.",
            "Ctrl+S, export Day3.mp3 and listen on a different speaker — phone, car, kitchen radio. Note what disappears. You will fix it on Day 6; today you just learn it."
          ]
        }
      ]
    },
    {
      "day": 4,
      "title": "Record the Lead",
      "subtitle": "A real recorded performance",
      "goal": "Put a real performance on top — voice, guitar, or a lead instrument played live — recorded cleanly enough that mixing it is a pleasure instead of a rescue mission. This is the day the song stops being a loop and starts being yours.",
      "guideChapters": [
        4,
        7
      ],
      "bounceFile": "Day4.mp3",
      "deliverable": "A comped lead performance across verse and chorus, recorded at healthy levels, with alternate takes preserved on muted layers, and Day4.mp3 exported.",
      "doneWhen": "The lead plays start to finish with no clipped peaks, no audible edit clicks, at least one moment that makes you grin, and Day4.mp3 is exported.",
      "videoIds": [
        "Re1ADi7t06c",
        "Jd94-O55coY",
        "gvLJr3sGHJA"
      ],
      "blocks": [
        {
          "id": "d4-b1",
          "title": "Block 1 — Set up to record well",
          "minutes": 20,
          "steps": [
            "Lower the block size to 128 or below so you hear yourself without echo-delay (Guide §4.3). If the computer crackles, use your interface's direct monitoring instead and turn Studio One's Monitor button off to avoid hearing yourself twice.",
            "Set gain on the interface, not in the software (Guide §4.2): sing or play your loudest part and aim for peaks around −12 to −6 dB. Quiet and clean beats loud and clipped, every time.",
            "Headphones on whenever a microphone is live. Move away from walls and corners if you can; the room is part of the recording (Guide §4.5), and soft furnishings are free acoustic treatment.",
            "Record ten seconds, play it back, and honestly judge: is it clear, undistorted, and free of computer fan and room echo? Fix position and gain now — ten minutes here saves an hour on Day 5."
          ]
        },
        {
          "id": "d4-b2",
          "title": "Block 2 — Record takes, not perfection",
          "minutes": 40,
          "steps": [
            "Loop the chorus (or the section your lead belongs to) with the pre-count on, and record three full takes back to back using layers (Guide §4.7). Do not stop to fix a flubbed line — finish the take. Perfectionism mid-take is how sessions die.",
            "Rest your voice or hands for two minutes. Then record the verse the same way: three takes, no stopping.",
            "If one phrase keeps defeating you, punch in on just that phrase (Guide §4.6) rather than re-recording the section. That is what punch-in is for.",
            "No microphone or instrument? Record the lead as a virtual instrument played live on your keyboard, mistakes included, and treat it with the same three-take discipline. A performed MIDI lead still sounds performed."
          ]
        },
        {
          "id": "d4-b3",
          "title": "Block 3 — Comp the best performance",
          "minutes": 20,
          "steps": [
            "Open the layers and build one composite take: the best line from take 1, the best phrase from take 2, and so on (Guide §4.7). Judge by feel first, tuning second — listeners forgive a slightly flat note sung with conviction and never forgive a correct note sung like a tax form.",
            "Crossfade the joins (X) so edits do not click. Solo the comp once to check the seams, then listen in the full mix, where small imperfections mostly vanish.",
            "Mute (do not delete) the unused layers. Tomorrow-you may want an alternate phrase; the pool keeps everything anyway (Guide §4.9)."
          ]
        },
        {
          "id": "d4-b4",
          "title": "Block 4 — Save and bounce (added fix)",
          "minutes": 5,
          "steps": [
            "Ctrl+S to save your comped lead and muted backup layers.",
            "Export a rough mixdown (Ctrl+E) as Day4.mp3 so your daily bounce log stays unbroken."
          ]
        }
      ]
    },
    {
      "day": 5,
      "title": "Edit and Add Effects",
      "subtitle": "Tight timing + space and character",
      "goal": "Tighten what you recorded and give the song its space — timing fixed where it distracts, reverb and delay placing everything in one believable room. Editing is invisible when it works; effects are where the song gets its mood.",
      "guideChapters": [
        7,
        8
      ],
      "bounceFile": "Day5.mp3",
      "deliverable": "An edited song with distracting timing fixed, one shared reverb, one delay, and any keeper effect chains saved as presets.",
      "doneWhen": "You can listen start to finish without wincing at a timing slip, and muting the effects makes the song smaller — not better.",
      "videoIds": [
        "uMCcJ11hkE4",
        "Qm9yx-irgOI",
        "JSB4fllxLjE"
      ],
      "blocks": [
        {
          "id": "d5-b1",
          "title": "Block 1 — Edit for feel, not for the grid",
          "minutes": 30,
          "steps": [
            "Listen through once with a notepad and mark only the moments that distract — a late entrance, a bum note, a breath like a vacuum cleaner. If you did not notice it while listening for pleasure, it does not need fixing.",
            "Fix MIDI timing with quantize at partial strength (Guide Ch. 7); fix audio timing with bend markers on the few notes that truly wander (Guide Ch. 7, \"Quantizing audio with bend markers\"). Nudge whole events by dragging their bottom half; remember the smart Arrow tool's zones (Guide §2.7).",
            "Trim silences at the starts and ends of audio events, and add short fades so nothing clicks. Remove the loudest breaths by lowering those moments' gain rather than deleting them — a song with no breaths sounds embalmed.",
            "Check the joins from yesterday's comp one more time in the full mix. Then stop editing. The grid is a servant; the groove is the master."
          ]
        },
        {
          "id": "d5-b2",
          "title": "Block 2 — Effects: inserts, sends, and restraint",
          "minutes": 40,
          "steps": [
            "Inserts process one channel (Guide Ch. 8): put a gentle EQ on the lead to roll off rumble below the voice or instrument, and a compressor only if the level jumps around distractingly. One insert at a time, bypassing to compare — if you cannot hear the improvement, remove it.",
            "Sends share one effect across channels: create one reverb on an FX channel (100% wet) and send a little of the lead, melody, and snare to it. One shared room glues a song together in a way five different reverbs never will.",
            "Add a tempo-synced delay send for the lead or melody, mixed low enough that you notice it mainly when it stops. Delay is reverb's tidier cousin — it adds space without washing out the words.",
            "Try one event effect (Guide Ch. 8) on a single moment — the last word of the chorus, the intro hit — for a touch of theatre. Save any chain you love as an FX chain preset; future songs will thank you.",
            "The restraint test: mute all effects. The song should sound drier but still good. Unmute — it should sound like the same song in a nicer room, not a different song underwater."
          ]
        },
        {
          "id": "d5-b3",
          "title": "Block 3 — Save and bounce",
          "minutes": 10,
          "steps": [
            "Ctrl+S, export Day5.mp3, and compare it with Day3.mp3. The distance between those two files is what editing and effects actually do."
          ]
        }
      ]
    },
    {
      "day": 6,
      "title": "Mix It",
      "subtitle": "Balanced levels, pan, automation",
      "goal": "Balance everything so the song works on any speaker — levels set in signal order, a place for every instrument, and automation that makes the chorus lift. Mixing is mostly turning things down.",
      "guideChapters": [
        9
      ],
      "bounceFile": "Day6.mp3",
      "deliverable": "A balanced mix with headroom on the bus, deliberate panning, chorus-lift automation, and a saved console scene you can return to.",
      "doneWhen": "The lead is understandable on a phone speaker at arm's length, nothing clips, and the chorus feels bigger than the verse without you touching the volume.",
      "videoIds": [
        "Kc0Ez1k2-EU",
        "xNhQlJyPOQg",
        "ngUOMfyyfrM"
      ],
      "blocks": [
        {
          "id": "d6-b1",
          "title": "Block 1 — Gain staging and the rough balance",
          "minutes": 30,
          "steps": [
            "Raise the block size to 512 or 1024 — you are mixing now, not monitoring, and the computer will thank you (Guide Ch. 1).",
            "Pull every fader down. Bring up the lead first to a comfortable level, then the drums under it, then bass, then chords, then melody — in that order, in signal order (Guide §9.1). The lead is the song; everything else is furniture arranged around it.",
            "Keep the main fader at 0 dB and aim for the mix bus peaking around −6 dB. Headroom today is loudness you can add cleanly tomorrow.",
            "Turn on numeric peak readings (Guide §9.5) so you are reading numbers, not guessing from bouncing meters. Check no channel is clipping; fix clipping at the channel, never by pulling the master down."
          ]
        },
        {
          "id": "d6-b2",
          "title": "Block 2 — Pan, EQ space, and the console",
          "minutes": 25,
          "steps": [
            "Pan for width: lead and bass dead centre, chords slightly left, melody slightly right, hats and percussion spread a little wider. If everything is centred, everything fights.",
            "Carve with EQ only where two instruments collide: if the chords muddy the lead, dip the chords where the lead lives rather than boosting the lead. Subtraction mixes cleaner than addition.",
            "Use Solo Safe (Shift+click S, Guide §9.5) on your reverb and delay returns so soloing a channel does not silence its space. Filter the console view (Guide §9.3) if the channel count overwhelms.",
            "Save a Mix Console Scene (Guide §9.4) of this balance before you start experimenting (tick faders, panning, inserts, sends in Recall Options!). Scenes let you try a bolder mix and retreat in one click."
          ]
        },
        {
          "id": "d6-b3",
          "title": "Block 3 — Automation and the reference check",
          "minutes": 25,
          "steps": [
            "Automate the moments that matter (Guide §9.6): lead up 1–2 dB in the chorus, chords down under the verse vocal, a reverb swell into the final chorus. Small moves, big feelings.",
            "A/B against your reference track at matched loudness — turn the reference down to your mix's level, never yours up. Note one thing theirs does better (usually: less bass, clearer lead) and make that single adjustment.",
            "Ctrl+S, export Day6.mp3 and play it on your phone speaker and in the car if you can. The phone test is brutal and honest: if the lead and the beat survive it, the mix is working. Note fixes; apply only the top two tonight."
          ]
        }
      ]
    },
    {
      "day": 7,
      "title": "Master, Export, Share",
      "subtitle": "Final master + exported files",
      "goal": "Finish. A gentle master that makes the song loud enough to sit beside commercial tracks, clean exports in the formats you need, and — the step everyone skips — sending it to an actual human being.",
      "guideChapters": [
        10,
        11
      ],
      "bounceFile": "Master WAV + MP3",
      "deliverable": "A mastered WAV, a shareable MP3, exported stems, a reusable template — and one human who has heard your song.",
      "doneWhen": "The MP3 has left your computer. That is the finish line; everything before it was rehearsal.",
      "videoIds": [
        "hjztzLKvJ3M",
        "DIYQ6dSrQUQ",
        "8G2U_nFDqBM"
      ],
      "blocks": [
        {
          "id": "d7-b1",
          "title": "Block 1 — The master chain, kept honest",
          "minutes": 30,
          "steps": [
            "On the main output, add only what the mix needs (Guide §10.1): a limiter last in the chain to catch peaks and raise overall level, and at most one gentle EQ or compressor before it. If the mix needs surgery, go back to Day 6 — mastering is a frame, not a repair shop.",
            "Raise the limiter's input until the song is competitively loud, then back off until the drums stop sounding squashed. Loudness that costs the groove is a bad trade; streaming services turn loud songs down anyway.",
            "A/B with the master chain bypassed, at matched loudness. Louder always sounds \"better\" — match levels so you are judging quality, not volume.",
            "Curious about mastering several songs as an album? That is the Project Page (Guide §10.2) — worth knowing exists, not needed for one song today."
          ]
        },
        {
          "id": "d7-b2",
          "title": "Block 2 — Export like a professional",
          "minutes": 20,
          "steps": [
            "Set the loop or selection to exactly the song, including the reverb tail at the end — cutting the tail is the classic beginner export mistake.",
            "Export a 24-bit WAV master (full quality, your archive copy) and an MP3 for sharing (Ctrl+E, Guide §10.3). Name them with the song title and date, not \"final_FINAL2\".",
            "Also export stems (Ctrl+Shift+E, Guide §10.4) — drums, bass, chords, melody, lead as separate files. Stems are insurance: a future remix, a collaborator, or a fix six months from now all start here.",
            "Listen to the exported MP3 outside Studio One, start to finish, on the device you will share it from. You are checking the file people will actually hear."
          ]
        },
        {
          "id": "d7-b3",
          "title": "Block 3 — Share it, then set up the next one",
          "minutes": 25,
          "steps": [
            "Send the MP3 to one person — a friend, family, your future self via email. Say what it is: \"First song I finished in Studio One, made in a week.\" Finished and shared beats perfect and private, every time.",
            "Save the song as a template (File > Save As Template, Guide §11.2) with your tracks, colours, effects sends, and console scene intact. Your next song now starts at Day 2 speed.",
            "Write three lines in your song notes below: what worked, what fought you, what you will try next time. This tiny review is where the real learning compounds.",
            "Clean up: remove unused audio files from the pool (Guide §12.5) so the song folder stays lean, final Ctrl+S, and close Studio One like someone who finishes things."
          ]
        }
      ]
    }
  ],
  "cheatSheet": [
    {
      "category": "Transport & Navigation",
      "color": "#3b82f6",
      "items": [
        {
          "win": "Spacebar",
          "mac": "Spacebar",
          "action": "Play / stop",
          "quiz": true
        },
        {
          "win": ",",
          "mac": ",",
          "action": "Return to song start",
          "quiz": true
        },
        {
          "win": "/",
          "mac": "/",
          "action": "Loop on/off",
          "quiz": true
        },
        {
          "win": "P",
          "mac": "P",
          "action": "Loop to selection",
          "quiz": true
        },
        {
          "win": "F",
          "mac": "F",
          "action": "Auto-scroll on/off",
          "quiz": true
        },
        {
          "win": "Alt+Z",
          "mac": "Option+Z",
          "action": "Zoom to fit whole song",
          "quiz": true
        },
        {
          "win": "E / W",
          "mac": "E / W",
          "action": "Horizontal zoom in / out",
          "quiz": true
        },
        {
          "win": "Shift+E / W",
          "mac": "Shift+E / W",
          "action": "Expand / shrink track height",
          "quiz": true
        },
        {
          "win": "Shift+F",
          "mac": "Shift+F",
          "action": "Full screen",
          "quiz": true
        },
        {
          "win": "Alt+P",
          "mac": "Option+P",
          "action": "Play-start marker",
          "quiz": true
        },
        {
          "win": "Num *",
          "mac": "Num *",
          "action": "Start recording (numeric keypad)",
          "quiz": true
        }
      ]
    },
    {
      "category": "Song & Tracks",
      "color": "#10b981",
      "items": [
        {
          "win": "Ctrl+N",
          "mac": "Cmd+N",
          "action": "New song",
          "quiz": true
        },
        {
          "win": "T",
          "mac": "T",
          "action": "Add Tracks dialog",
          "quiz": true
        },
        {
          "win": "Ctrl+S",
          "mac": "Cmd+S",
          "action": "Save song",
          "quiz": true
        },
        {
          "win": "Ctrl+Z",
          "mac": "Cmd+Z",
          "action": "Undo",
          "quiz": true
        },
        {
          "win": "D",
          "mac": "D",
          "action": "Duplicate selection",
          "quiz": true
        },
        {
          "win": "Ctrl+A",
          "mac": "Cmd+A",
          "action": "Select all events",
          "quiz": true
        },
        {
          "win": "Ctrl+C / V",
          "mac": "Cmd+C / V",
          "action": "Copy / paste at playhead",
          "quiz": true
        },
        {
          "win": "I",
          "mac": "I",
          "action": "Toggle Inspector",
          "quiz": true
        },
        {
          "win": "F3",
          "mac": "F3",
          "action": "Toggle Mix Console",
          "quiz": true
        },
        {
          "win": "F5",
          "mac": "F5",
          "action": "Toggle Browser",
          "quiz": true
        }
      ]
    },
    {
      "category": "Tools & Editing",
      "color": "#f59e0b",
      "items": [
        {
          "win": "1 / 2 / 3",
          "mac": "1 / 2 / 3",
          "action": "Arrow / Range / Split tool (Arrange view; in Note Editor 3 = Paint)",
          "quiz": true
        },
        {
          "win": "7",
          "mac": "7",
          "action": "Audio Bend tool (Arrange view)",
          "quiz": true
        },
        {
          "win": "N",
          "mac": "N",
          "action": "Snap on/off",
          "quiz": true
        },
        {
          "win": "Q",
          "mac": "Q",
          "action": "Quantize selection",
          "quiz": true
        },
        {
          "win": "F2",
          "mac": "F2",
          "action": "Open / toggle Editor",
          "quiz": true
        },
        {
          "win": "Shift+M",
          "mac": "Shift+M",
          "action": "Mute / unmute event",
          "quiz": true
        },
        {
          "win": "Alt-drag",
          "mac": "Option-drag",
          "action": "Copy event or note",
          "quiz": true
        },
        {
          "win": "G",
          "mac": "G",
          "action": "Group events",
          "quiz": true
        },
        {
          "win": "X",
          "mac": "X",
          "action": "Create crossfade between overlapping events",
          "quiz": true
        },
        {
          "win": "Ctrl+M",
          "mac": "Cmd+M",
          "action": "Apply Melodyne",
          "quiz": true
        },
        {
          "win": "Ctrl+Alt+M",
          "mac": "Cmd+Option+M",
          "action": "Remove Melodyne",
          "quiz": true
        },
        {
          "win": "Ctrl+B",
          "mac": "Cmd+B",
          "action": "Bounce selected events",
          "quiz": true
        }
      ]
    },
    {
      "category": "Record, MIDI & Drums",
      "color": "#8b5cf6",
      "items": [
        {
          "win": "Caps Lock",
          "mac": "Caps Lock",
          "action": "Computer-keyboard (QWERTY) instrument",
          "quiz": true
        },
        {
          "win": "Tab / Arrows",
          "mac": "Tab / Arrows",
          "action": "QWERTY sustain · octave / velocity",
          "quiz": false
        },
        {
          "win": "Ctrl+,",
          "mac": "Cmd+,",
          "action": "Options / External Devices",
          "quiz": true
        },
        {
          "win": "C",
          "mac": "C",
          "action": "Toggle click track (metronome)",
          "quiz": true
        },
        {
          "win": "R / U",
          "mac": "R / U",
          "action": "Record arm / Toggle monitoring",
          "quiz": true
        },
        {
          "win": "Ctrl+Shift+P",
          "mac": "Cmd+Shift+P",
          "action": "Insert pattern part",
          "quiz": true
        },
        {
          "win": "Ctrl-drag",
          "mac": "Cmd-drag",
          "action": "Copy pad sample into Sample One",
          "quiz": false
        },
        {
          "win": "Shift-drag loop",
          "mac": "Shift-drag loop",
          "action": "Slice audio loop across Impact XT pads",
          "quiz": false
        }
      ]
    },
    {
      "category": "Mix & Export",
      "color": "#ec4899",
      "items": [
        {
          "win": "Ctrl-click fader",
          "mac": "Cmd-click fader",
          "action": "Reset fader / knob to 0 dB",
          "quiz": true
        },
        {
          "win": "Shift+click S",
          "mac": "Shift+click S",
          "action": "Toggle Solo Safe (green S)",
          "quiz": true
        },
        {
          "win": "A",
          "mac": "A",
          "action": "Show / hide automation lanes",
          "quiz": true
        },
        {
          "win": "Ctrl+E",
          "mac": "Cmd+E",
          "action": "Export Mixdown",
          "quiz": true
        },
        {
          "win": "Ctrl+Shift+E",
          "mac": "Cmd+Shift+E",
          "action": "Export Stems",
          "quiz": true
        },
        {
          "win": "Ctrl+Alt+B",
          "mac": "Cmd+Option+B",
          "action": "Bounce to new track (prints inserts)",
          "quiz": true
        },
        {
          "win": "Ctrl+U",
          "mac": "Cmd+U",
          "action": "Separate Stems (AI stem separation)",
          "quiz": true
        }
      ]
    },
    {
      "category": "Settings That Save Headaches",
      "color": "#06b6d4",
      "items": [
        {
          "win": "Block size",
          "mac": "Block size",
          "action": "128–256 samples to record · 512–1024 to mix",
          "quiz": false
        },
        {
          "win": "Recording peaks",
          "mac": "Recording peaks",
          "action": "Aim for −12 to −6 dB on interface gain",
          "quiz": false
        },
        {
          "win": "Main fader",
          "mac": "Main fader",
          "action": "Leave at 0 dB for export (use Mix Tool if hot)",
          "quiz": false
        },
        {
          "win": "Export loop",
          "mac": "Export loop",
          "action": "Extend past reverb/delay tails before exporting",
          "quiz": false
        },
        {
          "win": "Listen Bus",
          "mac": "Listen Bus",
          "action": "Room/headphone correction — heard, never printed",
          "quiz": false
        },
        {
          "win": "No sound?",
          "mac": "No sound?",
          "action": "Check Monitor + Record Arm, and Input = All Inputs",
          "quiz": false
        }
      ]
    }
  ],
  "midiTroubleshooter": [
    {
      "step": 1,
      "question": "Is MIDI reaching Studio One?",
      "check": "Watch the MIDI indicator at the left of the transport bar while pressing keys. Does the incoming arrow light up?",
      "fixIfNo": "Problem is before Studio One: reseat the USB cable, try another USB port, verify the keyboard is powered on, and check Options (Ctrl+,) > External Devices."
    },
    {
      "step": 2,
      "question": "Is MIDI reaching the instrument track?",
      "check": "Play keys and watch the activity meter on the instrument track header.",
      "fixIfNo": "Check that the track is selected and its lower routing menu (input source) is set to All Inputs."
    },
    {
      "step": 3,
      "question": "Is Monitor (speaker icon) turned on?",
      "check": "Look at the track header: is the blue speaker Monitor button (or red Record Arm button) lit?",
      "fixIfNo": "Click the Monitor button (or press U) — this is the #1 culprit for silent MIDI tracks!"
    },
    {
      "step": 4,
      "question": "Is the track pointed at the right instrument?",
      "check": "Check the UPPER routing menu on the track header.",
      "fixIfNo": "Make sure it points to the instrument you loaded (not None, and not a different instrument in the song)."
    },
    {
      "step": 5,
      "question": "Is Input set to All Inputs?",
      "check": "Check the LOWER routing menu on the track header.",
      "fixIfNo": "Set it to All Inputs so both your hardware controller and the Caps Lock QWERTY keyboard can trigger the track."
    },
    {
      "step": 6,
      "question": "Is the instrument powered on and not bypassed?",
      "check": "Open the instrument window and check its power button and bypass switch.",
      "fixIfNo": "Turn the instrument back on and un-bypass it. Also check that the track AND its console channel aren't muted."
    },
    {
      "step": 7,
      "question": "Read the raw MIDI Monitor",
      "check": "Click the word 'MIDI' in the transport bar to open the MIDI Monitor and press a key.",
      "fixIfNo": "If you see note-on/note-off messages, MIDI is arriving — play an existing audio track to verify your speakers/interface output path."
    }
  ],
  "mysteryFeatures": [
    {
      "symptom": "A channel keeps playing while others are soloed",
      "cause": "Solo Safe is active",
      "fix": "Look for a green 'S' button. FX channels are Solo Safe by default so reverb survives soloing. Hold Shift+click S to toggle it."
    },
    {
      "symptom": "Faders turned green and control the wrong thing",
      "cause": "Fader Flip is enabled",
      "fix": "Fader Flip turns faders green so they adjust send levels instead of volume. Click Fader Flip at the top-left of the Mix Console to return."
    },
    {
      "symptom": "One channel's meter looks different (green, 0 dB at top)",
      "cause": "Record Arm or Monitor is on",
      "fix": "Totally normal — Studio One switches to input-style metering when a track is armed or monitored."
    },
    {
      "symptom": "Hiding a console channel hid its Arrange track too",
      "cause": "Link Visibility is enabled",
      "fix": "Open the Channel List wrench menu in the Mix Console and turn off 'Link Visibility of Track List and Console'."
    },
    {
      "symptom": "A recalled Mix Console Scene kept my new plug-ins",
      "cause": "Inserts weren't ticked in Recall Options",
      "fix": "Before saving or recalling a Scene, open Recall Options and check Faders, Panning, Inserts, and Sends."
    },
    {
      "symptom": "Automation plays but won't record (or overwrites itself)",
      "cause": "Wrong automation mode",
      "fix": "Use Touch or Latch to record moves, then switch back to Read for playback (Write overwrites continuously)."
    },
    {
      "symptom": "My exported song cuts off the final reverb tail",
      "cause": "Loop region ended too early",
      "fix": "Extend the loop's right locator past the reverb/delay tail before running Export Mixdown (Ctrl+E)."
    },
    {
      "symptom": "Clicking a clip selects a range instead of moving it",
      "cause": "Smart Arrow Tool zones",
      "fix": "Drag the bottom half of an event to move it; the top half becomes the Range tool. Click the bracket icon to turn Smart Tool off."
    }
  ],
  "reviewAudit": [
    {
      "severity": "fixed",
      "where": "Guide Ch. 11 (§11.3, p. 44)",
      "issue": "Numpad Record shortcut mangled as '***** starts recording'",
      "fix": "Markdown bold/asterisk rendering bug in the PDF. Fixed to 'Num * (asterisk) starts recording' in the Guide and Cheat Sheet."
    },
    {
      "severity": "fixed",
      "where": "Guide Ch. 11 (§11.3, p. 44)",
      "issue": "Loop to selection listed as Shift+P instead of P",
      "fix": "Older Studio One 3 video shortcut conflicted with P used everywhere else. Unified to P (with note on Shift+P in older versions)."
    },
    {
      "severity": "fixed",
      "where": "Guide Ch. 8 (p. 33)",
      "issue": "Key shortcuts listed 'Shift+W zoom out to see the whole arrangement'",
      "fix": "Shift+W shrinks track height; W zooms out horizontally and Alt+Z zooms to fit the whole arrangement. Corrected in Ch. 8."
    },
    {
      "severity": "fixed",
      "where": "7-Day Challenge (Day 4, pp. 10–11)",
      "issue": "Day 4 omitted a Save & Bounce (Day4.mp3) block",
      "fix": "Page 18's Daily Checklist required Day4.mp3, but Day 4 ended at Block 3. Added Block 4 (Save & Bounce Day4.mp3) to Day 4."
    },
    {
      "severity": "fixed",
      "where": "1-Page Cheat Sheet (bottom-right card)",
      "issue": "'Headphone correction — never prints' clipped at right edge",
      "fix": "Fixed layout and added a responsive + clean print stylesheet plus a Windows/Mac key switcher and interactive flashcard trainer."
    },
    {
      "severity": "fixed",
      "where": "Guide Ch. 9–12 (Watch lists)",
      "issue": "Raw YouTube URLs printed inline instead of clean titled links",
      "fix": "Unified all 63 Quanta videos across every chapter and day into rich clickable video cards with durations, version badges, and watched tracking."
    },
    {
      "severity": "note",
      "where": "7-Day Challenge (Day 2) & Guide Ch. 7",
      "issue": "Minor note on Quantize Strength (50–70%)",
      "fix": "Day 2 mentions 50–70% quantize strength; clarified in the interactive Day 2 step how to use partial Quantize Strength or Humanize."
    }
  ]
};
