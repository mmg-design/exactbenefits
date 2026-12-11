import { useRef, useState, type CSSProperties } from "react";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";

type NavLink = { href: string; label: string };

/** A card in a mega panel: icon tile, title and a one- or two-line description. */
export type MegaLink = NavLink & {
  /** One or two short lines under the title. */
  description: string;
  /** Raw SVG markup of a line icon (a trusted file from src/assets/icons, imported with ?raw). */
  icon: string;
};

export type NavItem =
  | { label: string; href: string; links?: never; cards?: never; intro?: never }
  | { label: string; links: NavLink[]; href?: never; cards?: never; intro?: never }
  | {
      label: string;
      /** Opens a wide, centred panel of icon cards. */
      cards: MegaLink[];
      /** Left column of the panel: a short message and a button, such as to the section's landing page. */
      intro: { heading: string; button: NavLink };
      /** Where the label goes when clicked. The panel still opens on hover. */
      href: string;
      links?: never;
    };

/** Widest a mega panel gets, in rem. It also shrinks to fit the window. */
const MEGA_WIDTH = 74;
/** Space kept between a panel and the window edge, in px. */
const EDGE = 24;

interface Props {
  /** Top-level entries, in order. An entry with `links` opens a panel. */
  items: NavItem[];
  /** Path of the page being viewed, to mark its link. */
  currentPath?: string;
}

const clean = (path: string) => path.replace(/\/+$/, "");

/**
 * Desktop navigation on Radix: panels open on hover, and one shared panel
 * slides between triggers. Styles live in Nav.astro with the rest of the bar.
 */
export default function NavMenu({ items, currentPath = "" }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const triggers = useRef(new Map<string, HTMLButtonElement>());
  const [value, setValue] = useState("");
  const [panelX, setPanelX] = useState(0);
  const [sliding, setSliding] = useState(false);

  const onValueChange = (next: string) => {
    /* Only slide between open panels, so the first one appears in place. */
    setSliding(value !== "" && next !== "");
    const trigger = triggers.current.get(next);
    if (trigger && root.current) {
      const rootLeft = root.current.getBoundingClientRect().left;
      let x = trigger.getBoundingClientRect().left - rootLeft;
      /* A mega panel is wide: centre it in the window, under the whole nav. */
      if (items.find((item) => item.label === next)?.cards) {
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
        const winWidth = document.documentElement.clientWidth;
        const width = Math.min(MEGA_WIDTH * rem, winWidth - EDGE * 2);
        x = (winWidth - width) / 2 - rootLeft;
      }
      setPanelX(x);
    }
    setValue(next);
  };

  const isCurrent = (href: string) => clean(currentPath) === clean(href);

  return (
    <NavigationMenu.Root
      asChild
      value={value}
      onValueChange={onValueChange}
      delayDuration={80}
      aria-label={undefined}
    >
      <div
        ref={root}
        className="nav-menu_wrap"
        data-sliding={sliding || undefined}
        style={{ "--_panel-x": `${panelX}px` } as CSSProperties}
      >
        <NavigationMenu.List className="nav-menu_list">
          {items.map((item) =>
            item.cards ? (
              <NavigationMenu.Item key={item.label} value={item.label}>
                <NavigationMenu.Trigger
                  asChild
                  ref={(node) => {
                    if (node) triggers.current.set(item.label, node as HTMLButtonElement);
                  }}
                >
                  {/* A real link: clicking goes to the landing page; hovering opens the panel. */}
                  <a
                    className="nav-menu_trigger"
                    href={item.href}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                  >
                    {item.label}
                    <svg
                      className="nav-menu_arrow"
                      viewBox="0 0 66 70"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M17 2L50 34.9999L17 68"
                        stroke="currentColor"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </a>
                </NavigationMenu.Trigger>
                <NavigationMenu.Content
                  className="nav-menu_content mega theme-light"
                  style={{ "--_mega-width": `${MEGA_WIDTH}rem` } as CSSProperties}
                >
                  <div className="nav-menu_intro">
                    <p className="nav-menu_intro-heading">{item.intro.heading}</p>
                    <NavigationMenu.Link
                      className="button_wrap nav-menu_intro-button"
                      href={item.intro.button.href}
                      active={isCurrent(item.intro.button.href)}
                    >
                      <span className="button_text text-style-trim">
                        {item.intro.button.label}
                      </span>
                    </NavigationMenu.Link>
                  </div>
                  <ul className="nav-menu_cards">
                    {item.cards.map((card) => (
                      <li key={card.href}>
                        <NavigationMenu.Link
                          className="nav-menu_card"
                          href={card.href}
                          active={isCurrent(card.href)}
                        >
                          <span
                            className="nav-menu_card-icon"
                            aria-hidden="true"
                            dangerouslySetInnerHTML={{ __html: card.icon }}
                          />
                          <span className="nav-menu_card-title">{card.label}</span>
                          <span className="nav-menu_card-text">{card.description}</span>
                        </NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenu.Content>
              </NavigationMenu.Item>
            ) : item.links ? (
              <NavigationMenu.Item key={item.label} value={item.label}>
                <NavigationMenu.Trigger
                  className="nav-menu_trigger"
                  ref={(node) => {
                    if (node) triggers.current.set(item.label, node);
                  }}
                >
                  {item.label}
                  <svg
                    className="nav-menu_arrow"
                    viewBox="0 0 66 70"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M17 2L50 34.9999L17 68"
                      stroke="currentColor"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="nav-menu_content">
                  <ul className="nav_sublinks">
                    {item.links.map((link) => (
                      <li key={link.href}>
                        <NavigationMenu.Link
                          className="nav_link"
                          href={link.href}
                          active={isCurrent(link.href)}
                        >
                          {link.label}
                        </NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenu.Content>
              </NavigationMenu.Item>
            ) : (
              <NavigationMenu.Item key={item.label}>
                <NavigationMenu.Link
                  className="nav_link"
                  href={item.href}
                  active={isCurrent(item.href)}
                >
                  {item.label}
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            ),
          )}
        </NavigationMenu.List>
        <div className="nav-menu_position">
          <NavigationMenu.Viewport className="nav-menu_viewport" />
        </div>
      </div>
    </NavigationMenu.Root>
  );
}
