import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is SkillZen?",
    answer:
      "SkillZen is an AI-powered placement preparation platform that helps students practice interviews, improve resumes, solve coding challenges, and track their progress.",
  },
  {
    question: "Is the AI Interview realistic?",
    answer:
      "Yes. SkillZen simulates HR and technical interviews with AI-generated questions and provides instant feedback on your performance.",
  },
  {
    question: "Can I analyze my resume?",
    answer:
      "Absolutely! Upload your resume to receive ATS scores, keyword suggestions, and AI-powered improvement recommendations.",
  },
  {
    question: "Do I need to pay to use SkillZen?",
    answer:
      "No. SkillZen offers a free plan with core features, and you can upgrade anytime for unlimited access.",
  },
];

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#09090B] py-32">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[180px]" />
      </div>

      <div className="mx-auto max-w-4xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            FAQ
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Frequently Asked
            <br />

            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
            Everything you need to know about SkillZen.
          </p>

        </div>

        <div className="mt-16 space-y-5">

          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <button
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-lg font-semibold text-white">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition-transform ${
                    open === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {open === index && (
                <div className="border-t border-white/10 px-6 py-5 text-zinc-400 leading-8">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FAQ;