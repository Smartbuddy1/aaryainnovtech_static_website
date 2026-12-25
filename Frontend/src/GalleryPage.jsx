import React from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Camera,
  ExternalLink,
  Globe2,
  Linkedin,
  PlayCircle,
  Trophy,
  Users,
} from "lucide-react";
import { deduplicateImages } from "./utils/galleryUtils.js";

const galleryPath = (section, file) => `/media/gallery/${section}/${file}`;
const optimizedGalleryPath = (section, file) =>
  `/media/optimized/gallery/${section}/${file.replace(/\.(jpe?g|png)$/i, ".jpg")}`;
const achievementPath = (section, file) => `/media/achievements/${section}/${file}`;

const rawGallerySections = [
  {
    id: "featured-videos",
    eyebrow: "Featured highlights",
    title: "Aarya Innovtech visual highlights",
    summary: "Portfolio visuals, recognition moments, and brand communication assets.",
    icon: PlayCircle,
    images: [
      {
        id: "feat-vid-company-portfolio",
        src: galleryPath("featured-videos", "smart-buddy-company-portfolio.mp4"),
        poster: galleryPath("featured-videos", "aarya-innovtech-company-portfolio-poster.jpg"),
        title: "Aarya Innovtech company portfolio reel",
        alt: "Aarya Innovtech company portfolio video opening with the company brand and engineering message",
        size: "wide",
        type: "video",
        width: 1280,
        height: 722,
      },
      {
        id: "feat-vid-kamal-puraskar-2017",
        src: galleryPath("featured-videos", "udyog-janani-kamal-puraskar-2017.mp4"),
        poster: galleryPath("featured-videos", "udyog-janani-kamal-puraskar-2017-poster.jpg"),
        title: "Udyog Janani Kamal Puraskar 2017",
        alt: "Udyog Janani Kamal Puraskar 2017 visual highlight",
        size: "wide",
        type: "video",
        width: 1280,
        height: 722,
      },
    ],
  },
  {
    id: "public-sanitation",
    eyebrow: "Public sanitation",
    title: "Electronic ECO Toilet site installations",
    summary: "Installed ECO Toilet blocks, civic site views, and official site-visit moments.",
    icon: Building2,
    images: [
      {
        id: "pub-san-eco-toilet-public-block",
        src: galleryPath("public-sanitation", "eco-toilet-public-block.jpg"),
        title: "Public ECO Toilet block",
        alt: "Electronic ECO Toilet block installed at a public site",
        size: "panorama",
        width: 1156,
        height: 521,
      },
      {
        id: "pub-san-eco-toilet-site-visit",
        src: galleryPath("public-sanitation", "eco-toilet-site-visit.jpg"),
        title: "Site visit at ECO Toilet block",
        alt: "Officials standing near an Electronic ECO Toilet installation",
        size: "panorama",
        width: 1600,
        height: 721,
      },
    ],
  },
  {
    id: "sports-league",
    eyebrow: "Sports and community",
    title: "Team moments at Sakal Premier League Nashik 2025",
    summary: "Brand visibility, team photographs, and kit handover moments from the cricket team.",
    icon: Trophy,
    images: [
      {
        id: "sports-cricket-team-wide",
        src: galleryPath("sports-league", "aarya-innovtech-cricket-team-wide.jpg"),
        title: "Aarya Innovtech cricket team",
        alt: "Aarya Innovtech cricket team group photograph at Sakal Premier League Nashik",
        size: "large",
        width: 1600,
        height: 1200,
      },
      {
        id: "sports-kit-handover",
        src: galleryPath("sports-league", "aarya-innovtech-kit-handover.jpg"),
        title: "Team kit handover",
        alt: "Aarya Innovtech team kit handover at the Sakal Premier League Nashik event",
        size: "large",
        width: 900,
        height: 1600,
      },
      {
        id: "sports-team-stage",
        src: optimizedGalleryPath("sports-league", "aarya-innovtech-team-stage.jpg"),
        title: "Team stage photograph",
        alt: "Aarya Innovtech team group photograph in front of the event sponsor wall",
        size: "large",
        width: 3120,
        height: 4160,
      },
    ],
  },
  {
    id: "sakal-premier-league-2026",
    eyebrow: "Sakal Premier League",
    title: "Sakal Premier League 2026",
    summary: "Opening day of Sakal Premier League 2026—match-day excitement, team spirit, and memorable moments from the ground.",
    icon: Trophy,
    images: [
      {
        id: "spl-event-team-night",
        src: galleryPath("SPL", "WhatsApp Image 2026-12-24 at 1.30.52 PM.jpeg"),
        title: "Sakal Premier League team photograph",
        alt: "Aarya Innovtech team and Sakal Premier League players at the cricket event",
        size: "wide",
        width: 1280,
        height: 960,
      },
      {
        id: "spl-stage-team-night",
        src: galleryPath("SPL", "WhatsApp Image 2026-12-24 at 1.30.54 PM.jpeg"),
        title: "Teams gathered on stage",
        alt: "Teams gathered on stage at the Sakal Premier League",
        size: "wide",
        width: 1280,
        height: 960,
      },
      {
        id: "spl-winner-trophy",
        src: galleryPath("SPL", "WhatsApp Image 2026-12-24 at 1.30.56 PM.jpeg"),
        title: "Sakal Premier League winner's trophy",
        alt: "Sakal Premier League winner's trophy on display",
        size: "large",
        width: 960,
        height: 1280,
      },
      {
        id: "spl-trophy-presentation",
        src: galleryPath("SPL", "WhatsApp Image 2026-12-24 at 1.30.57 PM.jpeg"),
        title: "Trophy presentation",
        alt: "Aarya Innovtech representative beside the Sakal Premier League winning trophy",
        size: "large",
        width: 960,
        height: 1280,
      },
      {
        id: "spl-organizers-team",
        src: galleryPath("SPL", "WhatsApp Image 2026-12-24 at 1.31.09 PM.jpeg"),
        title: "Players and event organizers",
        alt: "Aarya Innovtech team with players and event organizers",
        size: "wide",
        width: 1280,
        height: 960,
      },
      {
        id: "spl-team-organizers",
        src: galleryPath("SPL", "WhatsApp Image 2026-12-24 at 1.31.17 PM.jpeg"),
        title: "Team and organizers with the trophy",
        alt: "Sakal Premier League players and organizers with the winning trophy",
        size: "wide",
        width: 1280,
        height: 960,
      },
      {
        id: "spl-player-group",
        src: galleryPath("SPL", "WhatsApp Image 2026-12-24 at 1.31.18 PM.jpeg"),
        title: "Sakal Premier League player group",
        alt: "Group photograph with Sakal Premier League players",
        size: "wide",
        width: 1280,
        height: 960,
      },
      {
        id: "spl-newspaper-coverage",
        src: galleryPath("SPL", "news.jpeg"),
        title: "Sakal Premier League newspaper coverage",
        alt: "Sakal newspaper coverage of the Premier League",
        size: "wide",
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    id: "leadership",
    eyebrow: "Leadership",
    title: "Leadership and global exposure",
    summary: "A personal leadership moment that complements the company story and founder visibility.",
    icon: Globe2,
    images: [
      {
        id: "leadership-global-moment",
        src: galleryPath("leadership", "leadership-global-moment.jpg"),
        title: "Founder global moment",
        alt: "Aarya Innovtech founder photographed during an international travel moment",
        size: "portrait",
        width: 768,
        height: 1362,
      },
    ],
  },
  {
    id: "student-mentorship",
    eyebrow: "Student mentorship & connect",
    title: "Youth mentorship and interaction",
    summary: "Inspiring future innovators and engineering students through hands-on guidance, industry advice, and knowledge sharing.",
    icon: Users,
    testimonial: {
      quote: "Hello Sir! I'm srushti Gosavi. It was a pleasure meeting you unexpectedly and having such a wonderful conversation. We really appreciate the valuable advice and insights you shared with us. It was a great learning experience",
      author: "Srushti Gosavi",
      role: "Engineering Student",
      platform: "LinkedIn",
      link: "https://lnkd.in/p/dV6KDiX4",
    },
    images: [
      {
        id: "student-mentorship-interaction",
        src: galleryPath("student-mentorship", "student-mentorship-interaction.jpg"),
        title: "Student Mentorship Interaction",
        alt: "Aarya Innovtech leadership with student group during mentorship interaction",
        size: "portrait",
        width: 768,
        height: 1024,
        quote: "Hello Sir! I'm srushti Gosavi. It was a pleasure meeting you unexpectedly and having such a wonderful conversation. We really appreciate the valuable advice and insights you shared with us. It was a great learning experience",
        author: "Srushti Gosavi (via LinkedIn)",
        link: "https://lnkd.in/p/dV6KDiX4",
      },
    ],
  },
  {
    id: "moonje-institute",
    eyebrow: "Mentorship and institute connect",
    title: "Dr. Moonje Institute interaction",
    summary: "Institute interaction moments, student leadership discussion, conference meeting, and recognition photographs.",
    icon: Users,
    images: [
      {
        id: "moonje-auditorium-group",
        src: achievementPath("moonje-institute", "auditorium-group.jpeg"),
        title: "Auditorium group",
        alt: "Large student group photograph at Dr. Moonje Institute",
        width: 1280,
        height: 853,
      },
      {
        id: "moonje-student-leaders-group",
        src: achievementPath("moonje-institute", "student-leaders-group.jpeg"),
        title: "Student leaders",
        alt: "Student leaders with guest speaker",
        width: 1280,
        height: 853,
      },
      {
        id: "moonje-meeting-certificates-wall",
        src: achievementPath("moonje-institute", "meeting-certificates-wall.jpeg"),
        title: "Certificates wall",
        alt: "Meeting room with certificates wall",
        width: 1600,
        height: 1200,
      },
      {
        id: "moonje-conference-room-discussion",
        src: achievementPath("moonje-institute", "conference-room-discussion.jpeg"),
        title: "Conference discussion",
        alt: "Discussion in the conference room",
        width: 1600,
        height: 1200,
      },
      {
        id: "moonje-mentor-sofa-talk",
        src: achievementPath("moonje-institute", "mentor-sofa-talk.jpeg"),
        title: "Mentor talk",
        alt: "Mentor speaking from the sofa",
        width: 1280,
        height: 853,
      },
      {
        id: "moonje-student-question",
        src: achievementPath("moonje-institute", "student-question.jpeg"),
        title: "Student question",
        alt: "Student asking a question",
        width: 1280,
        height: 853,
      },
      {
        id: "moonje-plaque-presentation",
        src: achievementPath("moonje-institute", "plaque-presentation.jpeg"),
        title: "Plaque presentation",
        alt: "Plaque presentation at the institute",
        width: 1280,
        height: 853,
      },
    ],
  },
];

const recentGallerySectionPriority = new Map([["sakal-premier-league-2026", 0]]);

const gallerySections = rawGallerySections
  .map((section) => ({
    ...section,
    images: deduplicateImages(section.images),
  }))
  .sort((a, b) => (recentGallerySectionPriority.get(a.id) ?? 999) - (recentGallerySectionPriority.get(b.id) ?? 999));

const galleryHeroImages = deduplicateImages([
  ...["sakal-premier-league-2026", "public-sanitation", "sports-league"].map((id) => {
    const section = gallerySections.find((item) => item.id === id);
    return section?.images?.[0] ? { ...section.images[0], category: section.eyebrow } : null;
  }),
].filter(Boolean));

function GalleryPage({ onNavigateHome, onOpenMedia }) {
  const openMedia = (image) => {
    onOpenMedia?.({
      title: image.title,
      category: image.category,
      src: image.src,
      alt: image.alt,
      type: image.type,
      poster: image.poster,
      quote: image.quote,
      author: image.author,
      link: image.link,
    });
  };

  const scrollToGallerySection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="gallery-page">
      <section className="gallery-page-hero">
        <div className="gallery-page-hero-bg" aria-hidden="true" />
        <div className="container gallery-page-hero-grid">
          <div className="gallery-page-copy" data-reveal>
            <div className="product-breadcrumb" aria-label="Breadcrumb">
              <button type="button" onClick={() => onNavigateHome("home")}>Home</button>
              <ArrowRight size={14} />
              <strong>Visuals</strong>
            </div>
            <span className="eyebrow light">
              <Camera size={15} /> Visuals
            </span>
            <h1>Aarya Innovtech visuals.</h1>
            <p>
              A curated view of product installations, institutional interactions, team moments,
              and recognition visuals from the Aarya Innovtech journey.
            </p>
            <div className="gallery-page-actions">
              <button className="button primary" type="button" onClick={() => scrollToGallerySection(gallerySections[0].id)}>
                View visuals <ArrowRight size={17} />
              </button>
              <button className="button glass" type="button" onClick={() => onNavigateHome("contact")}>
                Contact team
              </button>
            </div>
            <div className="gallery-page-summary" aria-label="Gallery summary">
              <span><strong>{gallerySections.length}</strong> sections</span>
              <span><strong>2019+</strong> journey</span>
            </div>
          </div>

          <div className="gallery-hero-preview" data-reveal>
            {galleryHeroImages.map((image, index) => (
              <button
                className={`gallery-hero-tile tile-${index + 1}`}
                type="button"
                onClick={() => openMedia(image)}
                aria-label={`Open ${image.title}`}
                key={`hero-${image.id}`}
              >
                <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
                <span>{image.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <nav className="gallery-page-nav" aria-label="Gallery sections">
        <div className="container gallery-page-nav-inner">
          {gallerySections.map((section) => {
            const Icon = section.icon;
            return (
              <button type="button" onClick={() => scrollToGallerySection(section.id)} key={section.id}>
                <Icon size={15} />
                <span>{section.eyebrow}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <main className="gallery-page-body">
        {gallerySections.map((section, sectionIndex) => {
          const Icon = section.icon;
          const sectionImages = section.images;

          return (
            <section className={`gallery-section ${sectionIndex % 2 ? "is-soft" : ""}`} id={section.id} key={section.id}>
              <div className="container">
                <div className="gallery-section-frame">
                  <div className="gallery-section-heading" data-reveal>
                    <div>
                      <span className="eyebrow">
                        <Icon size={15} /> {section.eyebrow}
                      </span>
                      <h2>{section.title}</h2>
                      <p>{section.summary}</p>
                    </div>
                  </div>

                  <div className={`gallery-page-grid ${sectionImages.length === 1 && !section.testimonial ? "is-single" : ""} ${section.testimonial ? "has-testimonial" : ""}`} data-reveal>
                    {sectionImages.map((image, imageIndex) => (
                      <button
                        className={`gallery-page-card is-${image.size || "standard"}`}
                        type="button"
                        onClick={() => openMedia({ ...image, category: section.eyebrow })}
                        aria-label={`Open ${image.title}`}
                        data-reveal
                        style={{
                          "--reveal-delay": `${imageIndex * 45}ms`,
                          "--gallery-ratio": image.width && image.height ? `${image.width} / ${image.height}` : undefined,
                        }}
                        key={image.id}
                      >
                        <span className="gallery-page-media">
                          <img
                            src={image.poster || image.src}
                            alt={image.alt}
                            width={image.width}
                            height={image.height}
                            loading="lazy"
                            decoding="async"
                          />
                          {image.type === "video" && (
                            <span className="gallery-page-play-badge">
                              <PlayCircle size={16} /> Play video
                            </span>
                          )}
                        </span>
                      </button>
                    ))}

                    {section.testimonial && (
                      <div className="gallery-testimonial-card" data-reveal>
                        <div className="gallery-testimonial-badge">
                          <Linkedin size={15} />
                          <span>Posted on LinkedIn</span>
                        </div>
                        <blockquote className="gallery-testimonial-quote">
                          &ldquo;{section.testimonial.quote}&rdquo;
                        </blockquote>
                        <div className="gallery-testimonial-footer">
                          <div className="gallery-testimonial-author">
                            <strong>{section.testimonial.author}</strong>
                            <span>{section.testimonial.role}</span>
                          </div>
                          <a
                            href={section.testimonial.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gallery-testimonial-link-btn"
                          >
                            <span>View on LinkedIn</span>
                            <ExternalLink size={14} />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </main>


    </div>
  );
}

export default GalleryPage;

