# The file format

One roadmap is one JSON file in `roadmaps/`. Its name is the roadmap's address on the site: small letters, numbers and hyphens, ending in `.json`. Don't rename a file, because that changes its address and breaks links to it.

```json
{
  "title": "Home Cooking Fundamentals",
  "description": "Cook a week of good meals without a recipe open.",
  "level": "Beginner",
  "icon": "chef",
  "capstone": "Cook and serve a three-course dinner for four",
  "stages": [
    {
      "title": "Knife, heat and salt",
      "days": 5,
      "objective": "Most cooking comes down to even cutting, the right heat and salting in layers.",
      "skipIf": "dice an onion evenly and season a soup by taste",
      "learn": [
        {
          "title": "Claw grip, and how to dice an onion evenly",
          "links": [{ "title": "How to chop an onion", "url": "https://www.wikihow.com/Chop-an-Onion" }]
        }
      ],
      "build": {
        "title": "Tomato sauce, two ways",
        "deliverable": "Two small pots of the same sauce, salted differently.",
        "doneWhen": ["The onion pieces are all about the same size"],
        "need": ["One chef's knife and a stable board"],
        "watchOutFor": ["Garlic burns in seconds"]
      },
      "questions": ["Why does a crowded pan steam food instead of browning it?"],
      "milestone": "Cook a tomato sauce you'd happily serve"
    }
  ]
}
```

## The roadmap

| Field | | What it is |
| :--- | :--- | :--- |
| `title` | required | The name of the roadmap, up to 120 characters |
| `description` | required | One sentence on what you can do at the end, up to 300 characters |
| `level` | required | `Beginner`, `Intermediate` or `Advanced` |
| `stages` | required | 1 to 20 stages, in order |
| `capstone` | | What someone finishes with. Shown as "You'll finish with" |
| `icon` | | One of the icons listed below |

## A stage

| Field | | What it is |
| :--- | :--- | :--- |
| `title` | required | Two to six words |
| `days` | required | How many days it takes. The site works out "Days 6–11" |
| `objective` | required | The main idea of the stage, in one or two sentences |
| `learn` | | Topics, each with a `title` and up to 12 `links` (`title` and `url`) |
| `build` | | Something to make or do (see below) |
| `practice` | | A simple list of exercises, with or without a `build` |
| `questions` | | Questions to check you've understood |
| `milestone` | | What you can do when the stage is finished |
| `skipIf` | | Ends the sentence "Skim this stage if you can already …" |
| `links` | | Links for the whole stage |
| `review` | | `true` for a stage that only reviews and catches up |

## What to build

`title` is required. `deliverable` describes the result in a sentence. The rest are short lists: `doneWhen`, `need` (shown as "What you need"), `result` ("What you'll have"), `watchOutFor` and `keepTo` (limits to respect).

## Icons

`python`, `typescript`, `nextjs`, `rust`, `react`, `workflow`, `code`, `terminal`, `server`, `database`, `cloud`, `container`, `network`, `cpu`, `smartphone`, `globe`, `layout`, `shield`, `git`, `brain`, `bot`, `chart`, `sigma`, `atom`, `flask`, `languages`, `book`, `graduation`, `pen`, `palette`, `box`, `camera`, `film`, `music`, `mic`, `briefcase`, `trending`, `megaphone`, `coins`, `dumbbell`, `leaf`, `heart`, `chef`, `gamepad`, `plane`, `rocket`, `lightbulb`, `compass`, `scale`, `building`, `chess`, `wrench`.
