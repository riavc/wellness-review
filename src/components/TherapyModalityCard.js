export default function TherapyModalityCard({ modality }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-200">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {modality.name}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {modality.description}
        </p>
      </div>
      
      {/* Placeholder for future features */}
      <div className="flex flex-wrap gap-2 mb-4">
        {/* Category tag placeholder */}
        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
          {modality.category || 'Therapy'}
        </span>
      </div>
      
      {/* Common conditions placeholder */}
      <div className="flex flex-wrap gap-1 mb-4">
        {modality.common_conditions?.slice(0, 3).map((condition, index) => (
          <span 
            key={index}
            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
          >
            {condition}
          </span>
        ))}
      </div>
      
      {/* Stars placeholder */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex text-yellow-400">
            {/* Placeholder for star rating */}
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-gray-300">★</span>
            ))}
          </div>
          <span className="ml-2 text-sm text-gray-500">
            (0 reviews)
          </span>
        </div>
        
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
          Learn More →
        </button>
      </div>
    </div>
  );
}
