import HeroHeader from "@/components/hero/HeroHeader";
import Section from "@/components/sections/Section";
import { url } from "@/utils/url";
import {
  CallToActionButton,
  DAYS_GROUP_ATTRIBUTE,
  DAYS_LIMIT_ATTRIBUTE,
  FeatureCard,
  LinkCard,
  dayAttributes,
  defaultDayAt,
  limitHolding,
  parseDayCondition,
} from "@semio-community/ecosystem-site-core";
import {
  Book,
  CodeSquare,
  Play,
  Rocket,
} from "@solar-icons/react-perf/LineDuotone";
import React from "react";

/**
 * An event the home page may show, with the days it is upcoming, under
 * way and still to come, as condition text (see `reader-days`).
 */
export interface HomeEvent {
  id: string;
  name: string;
  when?: string;
  where?: string;
  upcomingDays: string;
  underWayDays: string;
  toComeDays: string;
}

export interface HomePageProps {
  projectCount: number;
  /** Events a reader may still see as upcoming, soonest first. */
  events: HomeEvent[];
}

/**
 * The event that is under way, else the next one, on the reader's own day.
 * Every candidate is in the page; the page script shows the first that is
 * upcoming for the reader and hides the section when none is.
 */
function NextEvent({ events }: { events: HomeEvent[] }) {
  const at = defaultDayAt();
  const shown = limitHolding(
    events.map((event) => parseDayCondition(event.upcomingDays)),
    1,
    at,
  );
  return (
    <div
      {...{ [DAYS_GROUP_ATTRIBUTE]: "" }}
      hidden={!shown.some(Boolean) || undefined}
    >
      <Section
        id="events"
        title="Events"
        subtitle="Workshops and tutorials on Vizij, with the schedule and logistics on each event's page."
        variant="secondary"
      >
        <ul
          className="mx-auto max-w-4xl list-none p-0"
          {...{ [DAYS_LIMIT_ATTRIBUTE]: "1" }}
        >
          {events.map((event, index) => (
            <li
              key={event.id}
              {...dayAttributes(parseDayCondition(event.upcomingDays), at)}
              hidden={!shown[index] || undefined}
            >
              <div className="bg-special-lighter rounded-lg p-4 sm:p-8 border border-special backdrop-blur-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-color-500">
                  <span {...dayAttributes(parseDayCondition(event.underWayDays), at)}>
                    Happening now
                  </span>
                  <span {...dayAttributes(parseDayCondition(event.toComeDays), at)}>
                    Next event
                  </span>
                </p>
                <h3 className="mt-2 text-xl font-semibold wrap-break-word text-accent-base">
                  {event.name}
                </h3>
                {event.when || event.where ? (
                  <p className="mt-2 text-sm leading-6 text-color-500">
                    {[event.when, event.where].filter(Boolean).join(" · ")}
                  </p>
                ) : null}
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <CallToActionButton
                    href={url(`/events/${event.id}/`)}
                    variant="secondary"
                    className="sm:flex-1"
                  >
                    View the event page
                  </CallToActionButton>
                  <CallToActionButton
                    href={url("/events/")}
                    variant="tertiary"
                    className="sm:flex-1"
                  >
                    All events
                  </CallToActionButton>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

export default function HomePage({ projectCount, events }: HomePageProps) {
  const routeCards = [
    {
      title: "Docs",
      href: url("/docs/"),
      description:
        "Learn the mental models, architecture, and deployment concepts before you start wiring runtime behavior.",
      icon: Book,
    },
    {
      title: "Tutorials",
      href: url("/tutorials/"),
      description:
        "Follow one maintained tutorial spine from Hello Face through authoring, runtime behavior, and deployment.",
      icon: CodeSquare,
    },
    {
      title: "Demos",
      href: url("/demos/"),
      description:
        "See heavier live runtime experiences and experiments without treating them as the canonical learning path.",
      icon: Play,
    },
  ];

  return (
    <div className="space-y-12">
      <HeroHeader
        title={
          <>
            <div className="inline-block">Vizij is an open ecosystem for </div>{" "}
            <div>
              <span className="text-accent-one">designing</span>,{" "}
              <span className="text-accent-two">animating</span>, and{" "}
              <span className="text-accent-three">deploying</span> rendered
              robot faces.
            </div>
          </>
        }
        description={
          <span className="text-sm">
            Vizij brings authoring, runtime control, expressive behavior, and
            deployment into one shared system.
          </span>
        }
        headingTag={"h2"}
        actions={[
          {
            label: "Read Docs",
            href: url("/docs/"),
            variant: "primary",
            indicatorText: undefined,
          },
          {
            label: "Follow Tutorials",
            href: url("/tutorials/"),
            variant: "secondary",
            indicatorText: undefined,
          },
          {
            label: "Explore Demos",
            href: url("/demos/"),
            variant: "tertiary",
            indicatorText: undefined,
          },
        ]}
      />

      <Section
        id="motivation"
        title="Why this matters"
        subtitle="Expressive robot faces sit at the intersection of HRI research, embodied AI, demos, education, and deployment."
        variant="secondary"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              title: "Motivation",
              icon: Rocket,
              description:
                "Rendered faces are one of the fastest ways to prototype expressive, controllable robot behavior across research and product contexts.",
            },
            {
              title: "Problem",
              icon: CodeSquare,
              description:
                "Most teams still stitch together custom pipelines for design, rigging, runtime control, animation, and deployment, which makes their work brittle and hard to share.",
            },
            {
              title: "Solution",
              icon: Book,
              description:
                "Vizij gives those teams a shared ecosystem so authored assets, controls, expressive behaviors, and deployment patterns can travel together.",
            },
          ].map((card) => (
            <FeatureCard
              key={card.title}
              title={card.title}
              description={card.description}
              variant="secondary"
              iconComponent={card.icon}
            />
          ))}
        </div>
      </Section>

      <Section
        id="paths"
        title="Where to go next"
        subtitle="Choose the right entrypoint based on whether you need concepts, a guided workflow, or live runtime examples."
        variant="primary"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 lg:grid-cols-3">
          {routeCards.map((card) => (
            <LinkCard
              key={card.title}
              title={card.title}
              description={card.description}
              variant="primary"
              iconRender={(className) => <card.icon className={className} />}
              extraLinks={[{ label: `Open ${card.title}`, href: card.href }]}
            />
          ))}
        </div>
      </Section>

      {events.length > 0 ? <NextEvent events={events} /> : null}
    </div>
  );
}
