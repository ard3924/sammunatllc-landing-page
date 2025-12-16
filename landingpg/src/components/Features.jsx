const features = [
  {
    title: "Cutting-Edge Technology",
    desc: "Leveraging the latest frameworks and tools to build fast, scalable, and secure applications that stand the test of time.",
    icon: "🚀"
  },
  {
    title: "Business-Centric Approach",
    desc: "Tailored solutions that align perfectly with your business objectives, driving measurable growth and ROI.",
    icon: "📈"
  },
  {
    title: "Reliable & Timely Delivery",
    desc: "Committed to on-time delivery with high-quality, maintainable code and ongoing support to ensure long-term success.",
    icon: "⏰"
  },
  {
    title: "User Experience Focus",
    desc: "Designing intuitive, engaging interfaces that delight users and enhance customer satisfaction.",
    icon: "🎨"
  },
  {
    title: "Data-Driven Insights",
    desc: "Integrating analytics and AI to provide actionable insights that inform strategic decisions.",
    icon: "📊"
  },
  {
    title: "Scalable Architecture",
    desc: "Building systems that grow with your business, from startups to enterprises.",
    icon: "🏗️"
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Sammunat?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We deliver excellence through innovation, reliability, and a customer-first approach.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="group p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
