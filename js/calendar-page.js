/**
 * Loads data/meetings.json and renders a month grid with color-coded meeting types.
 */
(function () {
  const root = document.getElementById("club-cal-root");
  if (!root) return;

  const KINDS = ["board", "general", "committee", "show"];
  const KIND_LABEL = {
    board: "Board",
    general: "General",
    committee: "Committee",
    show: "Specialty / cluster",
  };

  let indexed = {};
  let viewYear;
  let viewMonth;

  function escapeHtml(s) {
    const div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }

  function toDateKey(y, m0, day) {
    return (
      y +
      "-" +
      String(m0 + 1).padStart(2, "0") +
      "-" +
      String(day).padStart(2, "0")
    );
  }

  function indexMeetings(data) {
    const byDate = {};
    function add(kind, arr) {
      (arr || []).forEach(function (m) {
        const key = m.date;
        if (!key) return;
        if (!byDate[key]) byDate[key] = [];
        byDate[key].push({ kind: kind, meeting: m });
      });
    }
    add("board", data.board);
    add("general", data.general);
    add("committee", data.committee);
    add("show", data.shows);
    return byDate;
  }

  function monthCells(year, monthIdx) {
    const cells = [];
    let d = 1 - new Date(year, monthIdx, 1).getDay();
    for (let i = 0; i < 42; i++) {
      const dt = new Date(year, monthIdx, d);
      cells.push({
        y: dt.getFullYear(),
        m: dt.getMonth(),
        day: dt.getDate(),
        inFocus: dt.getMonth() === monthIdx,
        key: toDateKey(dt.getFullYear(), dt.getMonth(), dt.getDate()),
      });
      d++;
    }
    return cells;
  }

  function isToday(y, m0, day) {
    const t = new Date();
    return (
      t.getFullYear() === y && t.getMonth() === m0 && t.getDate() === day
    );
  }

  function kindsOnDay(dateKey) {
    const list = indexed[dateKey] || [];
    const set = new Set();
    list.forEach(function (x) {
      set.add(x.kind);
    });
    return set;
  }

  function tintClass(kinds) {
    if (kinds.size === 0) return "";
    if (kinds.size === 1) {
      return "club-cal__cell--tint-" + [...kinds][0];
    }
    return "club-cal__cell--tint-mix";
  }

  function formatMonthTitle(year, monthIdx) {
    return new Date(year, monthIdx, 1).toLocaleDateString(undefined, {
      month: "long",
      year: "numeric",
    });
  }

  function weekdayHeaders() {
    const labels = [];
    const base = new Date(2024, 6, 7);
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      labels.push(
        d.toLocaleDateString(undefined, { weekday: "short" })
      );
    }
    return labels;
  }

  function meetingsInMonth(year, monthIdx) {
    const out = [];
    const prefix = toDateKey(year, monthIdx, 1).slice(0, 7);
    Object.keys(indexed).forEach(function (key) {
      if (key.slice(0, 7) !== prefix) return;
      indexed[key].forEach(function (entry) {
        out.push({ dateKey: key, kind: entry.kind, meeting: entry.meeting });
      });
    });
    out.sort(function (a, b) {
      const c = a.dateKey.localeCompare(b.dateKey);
      if (c !== 0) return c;
      return KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind);
    });
    return out;
  }

  function formatLongDate(dateKey) {
    const d = new Date(dateKey + "T12:00:00");
    if (Number.isNaN(d.getTime())) return dateKey;
    return d.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  function renderDetail(year, monthIdx) {
    const items = meetingsInMonth(year, monthIdx);
    if (items.length === 0) {
      return (
        '<p class="club-cal-empty-month">No meetings or specialty weekends listed for this month. Use the arrows to check other months, or watch club email.</p>'
      );
    }
    let html = '<ul class="club-cal-detail-list">';
    items.forEach(function (row) {
      const m = row.meeting;
      const title = escapeHtml(m.title || "Meeting");
      const time = m.time ? escapeHtml(m.time) : "";
      const where = m.where ? escapeHtml(m.where) : "";
      const cancelled = m.cancelled
        ? " <em>(Cancelled)</em>"
        : "";
      const kindClass = "club-cal-kind--" + row.kind;
      let linkHtml = "";
      if (m.link) {
        const lab = m.linkLabel ? escapeHtml(m.linkLabel) : "More info";
        linkHtml =
          ' <a href="' +
          escapeHtml(m.link) +
          '" class="club-cal-detail-link" target="_blank" rel="noopener noreferrer">' +
          lab +
          "</a>";
      }
      const note = m.note
        ? '<br><span class="calendar-meeting-note">' + escapeHtml(m.note) + "</span>"
        : "";
      html +=
        "<li>" +
        '<span class="club-cal-kind ' +
        kindClass +
        '">' +
        escapeHtml(KIND_LABEL[row.kind]) +
        "</span> " +
        "<strong>" +
        formatLongDate(row.dateKey) +
        "</strong>" +
        cancelled +
        " — " +
        title +
        (time ? " · " + time : "") +
        linkHtml +
        (where ? "<br><span class=\"calendar-meeting-where\">" + where + "</span>" : "") +
        note +
        "</li>";
    });
    html += "</ul>";
    return html;
  }

  function render() {
    const cells = monthCells(viewYear, viewMonth);
    const wk = weekdayHeaders();
    let grid = '<div class="club-cal" role="group" aria-label="Club meetings and specialty weekends">';
    grid += '<div class="club-cal__weekdays">';
    wk.forEach(function (label) {
      grid += "<div>" + escapeHtml(label) + "</div>";
    });
    grid += '</div><div class="club-cal__grid">';
    cells.forEach(function (c) {
      const kinds = kindsOnDay(c.key);
      const muted = c.inFocus ? "" : " club-cal__cell--muted";
      const today = isToday(c.y, c.m, c.day)
        ? " club-cal__cell--today"
        : "";
      const tint = kinds.size && c.inFocus ? " " + tintClass(kinds) : "";
      let marks = "";
      KINDS.forEach(function (k) {
        if (kinds.has(k)) {
          marks +=
            '<span class="club-cal__mark club-cal__mark--' +
            k +
            '" title="' +
            escapeHtml(KIND_LABEL[k]) +
            '"></span>';
        }
      });
      grid +=
        '<div class="club-cal__cell' +
        muted +
        today +
        tint +
        '"' +
        (c.inFocus && kinds.size
          ? ' title="' +
            escapeHtml(
              [...kinds].map(function (k) {
                return KIND_LABEL[k];
              }).join(", ")
            ) +
            '"'
          : "") +
        ">";
      grid += '<span class="club-cal__num">' + c.day + "</span>";
      if (marks) {
        grid += '<div class="club-cal__marks">' + marks + "</div>";
      } else {
        grid += '<div class="club-cal__marks"></div>';
      }
      grid += "</div>";
    });
    grid += "</div></div>";

    const detail =
      '<div class="club-cal-detail"><h3>This month</h3>' +
      renderDetail(viewYear, viewMonth) +
      "</div>";

    root.innerHTML =
      '<div class="club-cal-wrap">' +
      '<div class="club-cal-toolbar">' +
      "<h2 class=\"club-cal-title\" id=\"club-cal-month-label\">" +
      escapeHtml(formatMonthTitle(viewYear, viewMonth)) +
      "</h2>" +
      '<div class="club-cal-nav">' +
      '<button type="button" id="club-cal-prev" aria-label="Previous month">←</button>' +
      '<button type="button" id="club-cal-today" aria-label="Jump to this month">Today</button>' +
      '<button type="button" id="club-cal-next" aria-label="Next month">→</button>' +
      "</div></div>" +
      '<div class="club-cal-legend" aria-hidden="true">' +
      '<span><span class="club-cal-dot club-cal-dot--board"></span> Board</span>' +
      '<span><span class="club-cal-dot club-cal-dot--general"></span> General</span>' +
      '<span><span class="club-cal-dot club-cal-dot--committee"></span> Committee</span>' +
      '<span><span class="club-cal-dot club-cal-dot--show"></span> Specialty / cluster</span>' +
      "</div>" +
      grid +
      detail +
      "</div>";

    document.getElementById("club-cal-prev").onclick = function () {
      viewMonth--;
      if (viewMonth < 0) {
        viewMonth = 11;
        viewYear--;
      }
      render();
    };
    document.getElementById("club-cal-next").onclick = function () {
      viewMonth++;
      if (viewMonth > 11) {
        viewMonth = 0;
        viewYear++;
      }
      render();
    };
    document.getElementById("club-cal-today").onclick = function () {
      const t = new Date();
      viewYear = t.getFullYear();
      viewMonth = t.getMonth();
      render();
    };
  }

  function showError(msg) {
    root.innerHTML = '<p class="calendar-error">' + escapeHtml(msg) + "</p>";
  }

  const now = new Date();
  viewYear = now.getFullYear();
  viewMonth = now.getMonth();

  fetch("data/meetings.json", { cache: "no-store" })
    .then(function (res) {
      if (!res.ok) throw new Error("Could not load meeting schedule.");
      return res.json();
    })
    .then(function (data) {
      indexed = indexMeetings(data);
      render();
    })
    .catch(function () {
      showError(
        "We couldn’t load the meeting file. If you’re viewing this offline, open the site from GitHub Pages in a browser."
      );
    });
})();
