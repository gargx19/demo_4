import { motion } from "framer-motion";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { team } from "../data/siteData";
import SectionHeading from "./SectionHeading";

export default function Team() {
  return (
    <section id="team" className="relative py-24 sm:py-28">
      <div className="section-frame">
        <SectionHeading
          eyebrow="Artists"
          title="Meet the Artists Behind demo 4"
          copy="A fictional premium team for this demo concept, shaped to show how a high-end salon can present expert care with warmth and polish."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {team.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.58, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="glass-card metal-border group overflow-hidden rounded-lg"
            >
              <div className="image-sheen relative h-72 overflow-hidden">
                <img
                  src={member.image}
                  alt={`${member.name}, ${member.role} at demo 4`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(9,7,7,0.78))]" />
                <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                  <a
                    href="https://instagram.com/"
                    aria-label={`${member.name} Instagram placeholder`}
                    className="grid h-9 w-9 place-items-center rounded-full border border-pearl/16 bg-night/55 text-pearl backdrop-blur-xl transition hover:border-champagne/45 hover:text-champagne"
                  >
                    <FaInstagram aria-hidden="true" />
                  </a>
                  <a
                    href="https://linkedin.com/"
                    aria-label={`${member.name} LinkedIn placeholder`}
                    className="grid h-9 w-9 place-items-center rounded-full border border-pearl/16 bg-night/55 text-pearl backdrop-blur-xl transition hover:border-champagne/45 hover:text-champagne"
                  >
                    <FaLinkedinIn aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl font-semibold text-pearl">{member.name}</h3>
                <p className="mt-1 text-sm font-bold text-champagne">{member.role}</p>
                <p className="mt-4 text-sm leading-7 text-pearl/64">{member.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {member.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-pearl/12 bg-pearl/[0.055] px-3 py-1 text-xs text-pearl/62">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
