import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "₹0",
    description: "Perfect for getting started.",
    features: [
      "5 AI Interviews / Month",
      "Basic Resume Analysis",
      "20 Coding Problems",
      "Community Support",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "₹499",
    description: "Everything you need for placements.",
    features: [
      "Unlimited AI Interviews",
      "Advanced Resume AI",
      "Unlimited Coding Problems",
      "Performance Dashboard",
      "Priority Support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For colleges & organizations.",
    features: [
      "Unlimited Students",
      "Admin Dashboard",
      "Analytics",
      "Custom Branding",
      "Dedicated Support",
    ],
    popular: false,
  },
];

function Pricing() {
  return (
    <section className="relative overflow-hidden bg-[#09090B] py-32">
      {/* Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[180px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="text-center">

          <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            Pricing
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Choose Your
            <br />

            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
            Whether you're just starting or preparing for your dream company,
            SkillZen has a plan for you.
          </p>

        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 ${
                plan.popular
                  ? "border-violet-500 bg-white/10"
                  : "border-white/10 bg-white/5"
              }`}
            >

              {plan.popular && (
                <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-1 text-sm font-semibold text-white">
                  <Sparkles size={16} />
                  Popular
                </div>
              )}

              <h3 className="text-3xl font-bold text-white">
                {plan.name}
              </h3>

              <p className="mt-3 text-zinc-400">
                {plan.description}
              </p>

              <div className="mt-8 text-5xl font-black text-white">
                {plan.price}

                {plan.price !== "Custom" && (
                  <span className="text-xl font-medium text-zinc-400">
                    /month
                  </span>
                )}
              </div>

              <ul className="mt-10 space-y-5">

                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-zinc-300"
                  >
                    <Check
                      size={18}
                      className="text-violet-400"
                    />

                    {feature}
                  </li>
                ))}

              </ul>

              <button
                className={`mt-10 w-full rounded-2xl py-4 font-semibold text-white transition ${
                  plan.popular
                    ? "bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 hover:scale-105"
                    : "border border-zinc-700 bg-zinc-900 hover:border-violet-500"
                }`}
              >
                Get Started
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;