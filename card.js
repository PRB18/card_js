// Inject CSS once
const style = document.createElement("style");
style.textContent = `
  .container {
    padding: 16px;
    display: flex;
  justify-content: center;  /* horizontal */
  align-items: center;      /* vertical */
  height: 100vh;            /* take full screen height */
  }

  /* Card layout: thumbnail left, text right */
  .card {
    display: flex;
    gap: 16px;
    width: 720px;                /* sensible fixed width for demo */
    max-width: 95%;
    background-color: #0b0b0b;
    color: #fff;
    border-radius: 8px;
    padding: 12px;
    box-sizing: border-box;
    align-items: flex-start;
    border: 1px solid rgba(255,255,255,0.08);
  }

  /* thumbnail column: fixed width so image isn't stretched */
  .thumbn {
    position: relative;
    flex: 0 0 200px;             /* thumb column width */ /*Fix this element at exactly 200px width, no growing, no shrinking.*/
  }

  .image {
    width: 100%;                 /* fills the thumb column */
    height: auto;
    display: block;
    border-radius: 6px;
    object-fit: cover;
  }

  .duration {
    position: absolute;
    bottom: 8px;
    right: 8px;
    background: rgba(0, 0, 0, 0.7);
    color: #fff;
    padding: 4px 6px;
    font-size: 12px;
    border-radius: 4px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.5);
  }

  /* content column: title + meta flow vertically */
  .card-content {
    flex: 1 1 auto;
    min-width: 0;                /* prevents overflow when text is long */
  }

  .title {
    margin: 0 0 8px 0;
    font-size: 18px;
    line-height: 1.2;
    color: #fff;
    /*white-space: nowrap;*/         /* optional: stop wrapping */
    overflow: hidden;
    /*text-overflow: ellipsis;*/     /* show ... if too long */
  }

  .meta {
    margin: 0;
    color: #9b9b9b;
    font-size: 13px;
  }
`;
document.head.appendChild(style);

// Updated createCard that uses a content wrapper
function createCard(title, cName, views, monthsOld, duration, thumbnail) {
    const main = document.querySelector(".container");

    const card = document.createElement("div");
    card.className = "card";

    const thumb = document.createElement("div");
    thumb.className = "thumbn";

    const image = document.createElement("img");
    image.className = "image";
    image.src = thumbnail;
    image.alt = title;

    const dur = document.createElement("span");
    dur.className = "duration";
    dur.textContent = duration;

    // content wrapper for title + meta
    const content = document.createElement("div");
    content.className = "card-content";

    const titleee = document.createElement("h3");
    titleee.className = "title";
    titleee.textContent = title;

    const p = document.createElement("p");
    p.className = "meta";
    p.textContent = `${cName} • ${views} views • ${monthsOld} months ago`;

    // assemble
    thumb.appendChild(image);
    thumb.appendChild(dur);

    content.appendChild(titleee);
    content.appendChild(p);

    card.appendChild(thumb);
    card.appendChild(content);

    main.appendChild(card);
}



createCard("Introduction to Backend | Sigma Web Dev video #2", "CodeWithHarry", 560000, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")
