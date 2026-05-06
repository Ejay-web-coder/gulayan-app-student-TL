import { useState, useEffect } from 'react'
import { FaTimes } from 'react-icons/fa'
import InputPriceField from '../../components/InputPriceField'

function ModalEditRecord({ isOpen, onClose, onSubmit, data }) {
  const initialFormState = {
    name: '',
    variety: '',
    notes: '',
    date_planted: '',
    seedling_count: '',
    batch_name: '',
    starting_fund: '',
    seedling_source: ''
  }

  const [formData, setFormData] = useState(initialFormState)
  const plantVarieties = [
    "Vegetables",
    "Leafy Greens",
    "Root Crops",
    "Herbs",
    "Fruits",
    "Legumes",
    "Spices",
    "Mushrooms",
    "Ornamentals",
    "Medicinal Plants",
    "Vines",
    "Fruit Trees",
    "Other",
    "Unknown",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleClose = () => {
    setFormData(initialFormState)
    onClose()
  }

  useEffect(() => {
    if (data) {
      setFormData({
        name: data.name || '',
        variety: data.variety || '',
        notes: data.notes || '',
        date_planted: data.date_planted || '',
        seedling_count: data.seedling_count || '',
        batch_name: data.batch_name || '',
        starting_fund: data.starting_fund || '',
        seedling_source: data.seedling_source || ''
      })
    } else {
      setFormData(initialFormState)
    }
  }, [data])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 py-6">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-4xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Edit Record</h2>
            <p className="text-sm text-gray-500">Update the selected plant record details.</p>
          </div>
          <button onClick={handleClose} className="text-gray-500 hover:text-gray-700 p-2 rounded-full">
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 px-6 py-6 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-700">Plant Name</span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              required
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-700">Variety</span>
            <select
              name="variety"
              value={formData.variety}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            >
              <option value="">Select variety</option>
              {plantVarieties.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-700">Batch Name</span>
            <input
              type="text"
              name="batch_name"
              value={formData.batch_name}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-700">Seedling Source</span>
            <input
              type="text"
              name="seedling_source"
              value={formData.seedling_source}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-700">Seedling Count</span>
            <input
              type="number"
              min="0"
              name="seedling_count"
              value={formData.seedling_count}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-700">Starting Fund</span>
            <InputPriceField
              formData={formData}
              setFormData={setFormData}
              name="starting_fund"
              id="starting_fund"
              placeholder="₱0"
            />
          </label>

          <label className="space-y-2 sm:col-span-2">
            <span className="text-sm font-medium text-gray-700">Date Planted</span>
            <input
              type="date"
              name="date_planted"
              value={formData.date_planted}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />
          </label>

          <label className="space-y-2 sm:col-span-2">
            <span className="text-sm font-medium text-gray-700">Notes</span>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none resize-none"
            />
          </label>

          <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3 justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Update Record
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ModalEditRecord;
