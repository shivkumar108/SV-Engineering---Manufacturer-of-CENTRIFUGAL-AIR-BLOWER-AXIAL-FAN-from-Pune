import { Award, Target, Users, Zap } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Precision Engineering',
      description: 'Every product is crafted with meticulous attention to detail and industry-leading standards.',
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'ISO certified processes ensure consistent quality and reliability in every unit we manufacture.',
    },
    {
      icon: Zap,
      title: 'Innovation Driven',
      description: 'Continuous R&D to deliver cutting-edge solutions that meet evolving industry demands.',
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Dedicated support team and custom solutions tailored to your specific requirements.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            About SV Engineering
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Established in Pune, SV Engineering has emerged as a leading manufacturer of
            high-performance centrifugal air blowers and axial fans. With a commitment to
            excellence and innovation, we serve diverse industries including manufacturing,
            HVAC, chemical processing, and more.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="bg-blue-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <value.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 lg:p-12 text-white">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                Why Choose SV Engineering?
              </h3>
              <p className="text-blue-100 leading-relaxed mb-6">
                We combine decades of engineering expertise with state-of-the-art manufacturing
                facilities to deliver products that exceed industry standards. Our commitment to
                quality, timely delivery, and exceptional after-sales service has made us the
                preferred choice for businesses across India.
              </p>
              <ul className="space-y-3">
                {[
                  'In-house design and manufacturing capabilities',
                  'Rigorous quality control at every production stage',
                  'Competitive pricing without compromising quality',
                  'Comprehensive warranty and maintenance support',
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="bg-blue-500 rounded-full p-1 mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-blue-50">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <img
                  src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Manufacturing Facility"
                  className="rounded-lg w-full h-auto shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
