import { Shield, Wrench, TrendingUp, Clock, Globe, Headphones } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: 'Certified Quality',
      description: 'ISO 9001:2015 certified manufacturing processes ensuring consistent quality and reliability.',
    },
    {
      icon: Wrench,
      title: 'Custom Solutions',
      description: 'Tailored designs and specifications to meet your unique industrial requirements.',
    },
    {
      icon: TrendingUp,
      title: 'High Efficiency',
      description: 'Energy-optimized designs that reduce operational costs and environmental impact.',
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'Streamlined production and logistics ensuring on-time delivery of your orders.',
    },
    {
      icon: Globe,
      title: 'Pan-India Service',
      description: 'Extensive service network covering major industrial hubs across the country.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Dedicated technical support team available round-the-clock for assistance.',
    },
  ];

  return (
    <section id="features" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why We Stand Out
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Our commitment to excellence goes beyond manufacturing. We deliver comprehensive
            solutions backed by expertise, quality, and reliable support.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-t-xl transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

              <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-blue-600/30">
                <feature.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 lg:p-12 text-center text-white shadow-2xl">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Ready to Experience Excellence?
          </h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who trust SV Engineering for their industrial air movement needs.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                const offset = 80;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                window.scrollTo({
                  top: offsetPosition,
                  behavior: 'smooth'
                });
              }
            }}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all hover:shadow-xl inline-flex items-center space-x-2"
          >
            <span>Get Started Today</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;
