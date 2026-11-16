const paragraphs = [
  "I know the exact frustration of a slow, buggy app. The awkward pause waiting for a page to load, the instinctive switch to another app, the quiet annoyance when things just don't work. That's the feeling I work to prevent.",
  "With 7 years of experience building and testing software, I specialise in designing QA strategies grounded in risk assessment and business priorities. I'm ISTQB certified and a Professional Scrum Master, with deep experience embedding quality into Agile delivery cycles and collaborating closely with developers to ensure features are thoroughly tested before every sprint ships.",
  "Automation is a core part of how I work. I use Cypress, Selenium, and Playwright to build reliable and scalable test suites. And I leverage AI in software quality to sharpen test coverage, write automation code, and make quality processes smarter across the board.",
  "Outside of work, I build things. Shirly is a personal finance app I created to track grocery prices and keep my shopping within budget. It auto-generates shopping lists from purchase history and tracks price changes in frequently used items. I also run a YouTube channel documenting real-world QA workflows, automation walkthroughs, and my general tech experience. When I'm not doing any of that, I'm making my own clothes, playing my violin, or dancing enthusiastically, if not always gracefully.",
  "If you care about shipping software that actually works, we'll get along just fine.",
]

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container about-container">
        <h2 className="about-title">About Me</h2>
        <div className="about-body">
          {paragraphs.map((text) => (
            <p key={text.slice(0, 40)}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  )
}