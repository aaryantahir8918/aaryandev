import { education, experiences, skillCategories } from "@/utils/data";
import { CaptionReveal, HeadingReveal } from "../TextReveal";
import { FiCheckCircle, FiAward, FiCalendar, FiMapPin } from "react-icons/fi";
import styles from "./Experience.module.scss";

export default function Experience() {
  return (
    <section id="experience" className={styles.section} data-reveal="section">
      <div className={styles.inner}>
        <CaptionReveal className={styles.kicker}>Track Record & Expertise</CaptionReveal>
        <HeadingReveal as="h2" text="Experience & Education" className={styles.heading} />

        <div className={styles.timeline}>
          {experiences.map((item) => (
            <article key={item.company} className={styles.item} data-reveal="line">
              <div className={styles.itemHeader}>
                <div>
                  <h3 className={styles.company}>{item.company}</h3>
                  <p className={styles.role}>{item.position}</p>
                </div>
                <div className={styles.metaBadge}>
                  <span className={styles.period}>
                    <FiCalendar />
                    {item.period}
                  </span>
                  <span className={styles.location}>
                    <FiMapPin />
                    {item.location}
                  </span>
                </div>
              </div>

              {Array.isArray(item.details) ? (
                <ul className={styles.detailList}>
                  {item.details.map((bullet, idx) => (
                    <li key={idx}>
                      <FiCheckCircle className={styles.bulletIcon} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.detail}>{item.details}</p>
              )}

              {item.skills && (
                <div className={styles.itemSkills}>
                  {item.skills.map((skill) => (
                    <span key={skill} className={styles.skillBadge}>
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        <div className={styles.bottomGrid}>
          {/* Education Card */}
          <div className={styles.educationCard} data-reveal="line">
            <div className={styles.eduHeader}>
              <FiAward className={styles.awardIcon} />
              <div>
                <span className={styles.eduCaption}>Education & Credentials</span>
                <h4 className={styles.degree}>{education.degree}</h4>
                <p className={styles.concentration}>{education.concentration}</p>
                <p className={styles.institution}>
                  {education.institution} • {education.location} • <span className={styles.timelineSpan}>{education.timeline}</span>
                </p>
              </div>
            </div>
            <div className={styles.honorsBox}>
              <strong>Honors & Awards:</strong>
              <div className={styles.honorsTags}>
                {Array.isArray(education.honors) ? (
                  education.honors.map((h) => (
                    <span key={h} className={styles.honorTag}>
                      {h}
                    </span>
                  ))
                ) : (
                  <span>{education.honors}</span>
                )}
              </div>
            </div>
            <p className={styles.eduDetail}>{education.highlights}</p>
          </div>

          {/* Core Competencies Card */}
          <div className={styles.skillsCard} data-reveal="line">
            <span className={styles.eduCaption}>Technical Core Competencies</span>
            <div className={styles.categoriesList}>
              {skillCategories.map((cat) => (
                <div key={cat.category} className={styles.categoryBlock}>
                  <h5>{cat.category}</h5>
                  <div className={styles.categoryPills}>
                    {cat.items.map((skill) => (
                      <span key={skill} className={styles.catPill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

