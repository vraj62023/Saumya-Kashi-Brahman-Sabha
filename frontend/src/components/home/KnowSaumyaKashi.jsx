import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    icon: "🕉️",
    question: "What is Saumya Kashi?",
    answer:
      "We are a community-driven organization dedicated to preserving the spiritual, cultural, and social heritage of Uttarkashi. Through service, education, tradition, and collective action, we strive to strengthen our roots while creating meaningful opportunities for future generations.",
  },
  {
    icon: "🌄",
    question: "What is our vision?",
    answer:
      "We envision a society where cultural values, spiritual awareness, education, and social responsibility grow together. Our goal is to inspire positive change while preserving the timeless traditions that define our identity.",
  },
  {
    icon: "📚",
    question: "How do we support education?",
    answer:
      "We believe education is the strongest foundation for progress. Through scholarships, learning resources, mentorship programs, workshops, and academic support initiatives, we aim to empower students and nurture lifelong learning.",
  },
  {
    icon: "🤝",
    question: "How do we serve society?",
    answer:
      "We actively support community welfare through charitable initiatives, healthcare assistance, aid for vulnerable individuals, social awareness programs, and efforts that promote dignity, compassion, and collective well-being.",
  },
  {
    icon: "🏛️",
    question: "How do we preserve culture and heritage?",
    answer:
      "We celebrate and promote the rich traditions of Uttarkashi through festivals, cultural programs, literature, rituals, and community gatherings. By preserving these values, we help future generations remain connected to their heritage.",
  },
  {
    icon: "🚀",
    question: "How do we empower youth?",
    answer:
      "We encourage young minds to become leaders of tomorrow through skill development programs, vocational training, mentorship, entrepreneurship awareness, and opportunities that foster confidence and self-reliance.",
  },
  {
    icon: "🌿",
    question: "What role does spirituality play?",
    answer:
      "Spiritual growth lies at the heart of our mission. Through religious gatherings, discourses, festivals, and community activities, we encourage ethical living, inner peace, and harmony among all members of society.",
  },
  {
    icon: "🆘",
    question: "How do we respond during emergencies?",
    answer:
      "During natural disasters, humanitarian crises, and unforeseen emergencies, we stand with affected communities by supporting relief efforts, rehabilitation initiatives, and recovery programs with compassion and responsibility.",
  },
  {
    icon: "❤️",
    question: "Why should you join us?",
    answer:
      "Joining Saumya Kashi means becoming part of a shared mission to preserve heritage, uplift communities, support education, promote service, and create a lasting positive impact for generations to come.",
  },
];

export default function KnowSaumyaKashi() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-saffron/10 text-saffron font-semibold tracking-wide">
            Discover Our Mission
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-stone-900">
            Know Saumya Kashi Brahman Sabha: Our Purpose, Vision and Values
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-stone-600 leading-8 text-lg">
            Rooted in tradition and driven by service, we work towards
            preserving cultural heritage, empowering communities, supporting
            education, and fostering spiritual and social well-being.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-5">
          {faqs.map((item, index) => (
            <div
              key={index}
              className={`
                overflow-hidden rounded-3xl border
                transition-all duration-500
                hover:-translate-y-1 hover:shadow-2xl
                ${
                  openIndex === index
                    ? "border-saffron bg-gradient-to-br from-white via-orange-50/50 to-white shadow-xl"
                    : "border-stone-200 bg-white shadow-sm"
                }
              `}
            >
              <button
                onClick={() => toggle(index)}
                className="w-full px-7 py-6 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">
                    {item.icon}
                  </span>

                  <h3 className="font-bold text-lg md:text-xl text-stone-800">
                    {item.question}
                  </h3>
                </div>

                <ChevronDown
                  size={24}
                  className={`
                    shrink-0 transition-all duration-500
                    ${
                      openIndex === index
                        ? "rotate-180 text-saffron"
                        : "text-stone-400"
                    }
                  `}
                />
              </button>

              <div
                className={`
                  overflow-hidden transition-all duration-500 ease-in-out
                  ${
                    openIndex === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }
                `}
              >
                <div className="px-7 pb-7">
                  <div className="h-px bg-gradient-to-r from-transparent via-saffron/30 to-transparent mb-5" />

                  <p className="text-stone-600 leading-8 text-[15px] md:text-base">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}