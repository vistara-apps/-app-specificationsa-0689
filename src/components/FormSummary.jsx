import React from 'react'
import { CheckCircle, RotateCcw } from 'lucide-react'

const FormSummary = ({ formData, onRestart }) => {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md mx-auto">
      <div className="text-center mb-6">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Form Complete!</h2>
        <p className="text-gray-600">Thank you for providing your information.</p>
      </div>

      <div className="space-y-4 mb-6">
        <h3 className="font-semibold text-gray-800 border-b pb-2">Summary</h3>
        {Object.entries(formData).map(([key, value]) => (
          <div key={key} className="flex justify-between items-center py-2">
            <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
            <span className="font-medium text-gray-800">{value}</span>
          </div>
        ))}
      </div>

      <div className="flex space-x-3">
        <button
          onClick={onRestart}
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <RotateCcw size={18} />
          <span>Start Over</span>
        </button>
        <button className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
          Submit
        </button>
      </div>
    </div>
  )
}

export default FormSummary