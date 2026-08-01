import React, { useState } from "react";
import "./Resources.css";
import { resources, faqs } from "../data/resources";
import usePageTitle from "../hooks/usePageTitle";

const ResourceCard = ({ r }) => (
  <article className="resource-card">
    <div className="resource-top">
      <div className="resource-type">{r.type}</div>
      <div className="resource-category">{r.category}</div>
    </div>
    <h3 className="resource-title">{r.title}</h3>
    <p className="resource-desc">{r.description}</p>
    <div className="resource-actions">
      <a href={r.link} className="btn" aria-label={`Open ${r.title}`}>
        Open
      </a>
      {r.file && (
        <a href={`/${r.file}`} className="btn secondary" download>
          Download
        </a>
      )}
    </div>
  </article>
);

const FAQItem = ({ q, onToggle, open }) => (
  <div className={`faq-item ${open ? "open" : ""}`}>
    <button className="faq-q" onClick={() => onToggle(q.id)}>
      {q.question}
      <span className="faq-toggle">{open ? "−" : "+"}</span>
    </button>
    {open && <div className="faq-a">{q.answer}</div>}
  </div>
);

const Resources = () => {
  usePageTitle("Resources & FAQs");
  const [filter, setFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState(null);

  const categories = ["All", ...new Set(resources.map((r) => r.category))];

  const filtered =
    filter === "All" ? resources : resources.filter((r) => r.category === filter);

  const toggleFaq = (id) => setOpenFaq(openFaq === id ? null : id);

  return (
    <div className="resources">
      <header className="resources-hero">
        <div>
          <h1>Resources & Guides</h1>
          <p>
            Helpful guides, templates and FAQs to support buyers, sellers and land
            owners. These are starter resources — you can replace them with
            real content later.
          </p>
        </div>
      </header>

      <section className="resources-controls">
        <div className="filters">
          <label>Filter by category:</label>
          <div className="filter-buttons">
            {categories.map((c) => (
              <button
                key={c}
                className={`filter-btn ${filter === c ? "active" : ""}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="resources-list">
        {filtered.length === 0 ? (
          <p className="muted">No resources found for this category.</p>
        ) : (
          <div className="cards-grid">
            {filtered.map((r) => (
              <ResourceCard key={r.id} r={r} />
            ))}
          </div>
        )}
      </section>

      <aside className="resources-faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((q) => (
            <FAQItem key={q.id} q={q} onToggle={toggleFaq} open={openFaq === q.id} />
          ))}
        </div>
      </aside>

      <footer className="resources-cta">
        <p>Need more help? Contact our support or request a custom guide.</p>
        <a href="#contact" className="btn primary">
          Contact Support
        </a>
      </footer>
    </div>
  );
};

export default Resources;