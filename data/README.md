# Club meeting data (`meetings.json`)

The [Member calendar](../calendar.html) reads **`meetings.json`** in this folder and shows a **month grid**: days are tinted and dotted by type — **Board** (red), **General** (teal), **Committee** (purple), **Specialty / cluster** (gold) for show weekends and supported-entry clusters. Use **Previous / Next** to change months; **Today** jumps to the current month.

## Who should edit it

Any officer with access to the club’s GitHub repository can update dates. You do **not** need to install software.

## How to edit on GitHub

1. Open **`data/meetings.json`** in the repo on GitHub.
2. Click the **pencil** (Edit) icon.
3. Change dates or add rows. Keep valid [JSON](https://www.json.org/) (commas between items, double quotes around text).
4. Scroll down, add a short commit message (e.g. “Add June board meeting”), and click **Commit changes**.
5. After a minute, refresh **calendar.html** on the live site to see updates.

## Arrays

| Array | Use for |
|-------|---------|
| `board` | Board meetings |
| `committee` | Committee meetings |
| `general` | General membership meetings |
| `shows` | Specialties, supported-entry weekends, FAST CAT days, cluster dates — **one object per calendar day** (repeat the block for multi-day events). |

Use `[]` for an empty list.

## Fields

Each object can use:

| Field | Required | Meaning |
|-------|----------|---------|
| `date` | Yes | `YYYY-MM-DD` (e.g. `2026-06-15`) |
| `time` | No | Free text, e.g. `7:00 PM` |
| `title` | No | Short label; defaults to “Meeting” if omitted |
| `where` | No | Location, Zoom link note, or “TBD” |
| `note` | No | Extra line in the “This month” list |
| `link` | No | URL (e.g. premium PDF or [legacy Upcoming Events](https://www.illinigreatdaneclub.com/UpcomingEvents.html)) |
| `linkLabel` | No | Short label for the link; defaults to “More info” |
| `cancelled` | No | If `true`, the row shows as cancelled |

## Reminders

The website **does not** send email. For automated reminders, use a shared **Google Calendar** with notifications, a **Google Group** / listserv, or a newsletter tool — see the copy on [calendar.html](../calendar.html).
