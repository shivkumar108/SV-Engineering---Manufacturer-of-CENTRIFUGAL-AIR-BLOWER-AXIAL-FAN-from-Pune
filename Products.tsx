import { Fan, Wind, Gauge, Settings } from 'lucide-react';

const Products = () => {
  const products = [
    {
      icon: Wind,
      name: 'Centrifugal Air Blower',
      description: 'High-efficiency centrifugal blowers designed for industrial applications requiring high pressure and consistent airflow.',
      features: [
        'Pressure range: 100-5000 mmWC',
        'Flow rate: 500-50000 CFM',
        'Energy-efficient motor options',
        'Corrosion-resistant construction',
      ],
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Fan,
      name: 'Axial Flow Fan',
      description: 'Robust axial fans providing high volume airflow with low pressure requirements, ideal for ventilation and cooling systems.',
      features: [
        'Flow rate: 1000-100000 CFM',
        'Low power consumption',
        'Variable speed options',
        'Weather-resistant designs',
      ],
      image: 'https://images.pexels.com/photos/159201/circuit-circuit-board-resistor-computer-159201.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  const applications = [
    { icon: Settings, name: 'Manufacturing Units' },
    { icon: Wind, name: 'HVAC Systems' },
    { icon: Gauge, name: 'Chemical Processing' },
    { icon: Fan, name: 'Dust Collection' },
  ];

  return (
    <section id="products" className="py-20 lg:py-28 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our Products
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Precision-engineered air movement solutions designed for demanding industrial environments.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 bg-blue-600 p-3 rounded-lg">
                  <product.icon className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Specifications:</h4>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <div className="bg-blue-100 rounded-full p-1 mt-0.5 flex-shrink-0">
                          <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 text-center mb-8">
            Industry Applications
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {applications.map((app, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-xl bg-gradient-to-br from-gray-50 to-blue-50 hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100"
              >
                <div className="bg-blue-600 p-4 rounded-full mb-4">
                  <app.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900">{app.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
