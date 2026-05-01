import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFormData } from '../store/interactionSlice';

const FormPanel = () => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.interaction.formData);

  const handleChange = (field, value) => {
    dispatch(setFormData({ [field]: value }));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Log HCP Interaction</h2>
      
      <div className="space-y-5">
        {/* Row 1: HCP Name & Type */}
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1">
               HCP Name
            </label>
            <input
              type="text"
              value={formData.hcp_name || ''}
              onChange={(e) => handleChange('hcp_name', e.target.value)}
              className="w-full p-2.5 text-sm border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Search or select HCP..."
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-700 mb-1">Interaction Type</label>
            <select 
              value={formData.interaction_type || 'Meeting'}
              onChange={(e) => handleChange('interaction_type', e.target.value)}
              className="w-full p-2.5 text-sm border border-gray-300 rounded-md bg-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Meeting</option>
              <option>Email</option>
              <option>Call</option>
            </select>
          </div>
        </div>

        {/* Row 2: Date & Time */}
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-700 mb-1">Date</label>
            <input 
              type="date" 
              value={formData.date || ''}
              onChange={(e) => handleChange('date', e.target.value)}
              className="w-full p-2.5 text-sm border border-gray-300 rounded-md bg-white outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-700 mb-1">Time</label>
            <input 
              type="time" 
              value={formData.time || ''}
              onChange={(e) => handleChange('time', e.target.value)}
              className="w-full p-2.5 text-sm border border-gray-300 rounded-md bg-white outline-none focus:ring-2 focus:ring-blue-500" 
            />
          </div>
        </div>

        {/* Row 3: Attendees */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-1">Attendees</label>
          <input 
            type="text" 
            value={formData.attendees || ''}
            onChange={(e) => handleChange('attendees', e.target.value)}
            placeholder="Enter names or search..." 
            className="w-full p-2.5 text-sm border border-gray-300 rounded-md bg-white outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>

        {/* Row 4: Topics */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-1">Topics Discussed</label>
          <textarea
            value={formData.topic || ''}
            onChange={(e) => handleChange('topic', e.target.value)}
            rows={3}
            placeholder="Enter key discussion points..."
            className="w-full p-2.5 text-sm border border-gray-300 rounded-md bg-white text-gray-800 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button className="mt-2 flex items-center gap-1 text-xs text-blue-600 font-medium hover:text-blue-800 w-fit">
            🎙️ Summarize from Voice Note (Requires Consent)
          </button>
        </div>

        {/* Row 5: Materials Shared */}
        <div className="border-t pt-4">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Materials & Samples</h3>
          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-1">Materials Shared</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={formData.materials_shared || ''}
                  onChange={(e) => handleChange('materials_shared', e.target.value)}
                  placeholder="Search materials..."
                  className="flex-1 p-2.5 text-sm border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="px-4 py-2 text-sm bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 transition-colors">
                  🔍 Search
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md border border-dashed border-gray-300">
              <span className="text-sm text-gray-500 italic">No samples added yet.</span>
              <button className="text-sm text-purple-600 font-bold hover:text-purple-800">
                + Add Sample
              </button>
            </div>
          </div>
        </div>

        {/* Row 6: Sentiment */}
        <div className="border-t pt-4">
          <label className="block text-sm font-semibold text-gray-700 mb-3">HCP Sentiment</label>
          <div className="flex gap-8">
            {['Positive', 'Neutral', 'Negative'].map((s) => (
              <label key={s} className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="radio" 
                  name="sentiment"
                  checked={formData.sentiment === s} 
                  onChange={() => handleChange('sentiment', s)}
                  className="accent-purple-600 w-4 h-4 cursor-pointer" 
                /> 
                <span className="text-sm text-gray-700 group-hover:text-purple-600 transition-colors">
                  {s === 'Positive' ? '😃' : s === 'Neutral' ? '😐' : '😠'} {s}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Row 7: Outcomes */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-1">Outcomes / Next Steps</label>
          <textarea
            value={formData.notes || ''}
            onChange={(e) => handleChange('notes', e.target.value)}
            rows={3}
            placeholder="Key agreements..."
            className="w-full p-2.5 text-sm border border-gray-300 rounded-md bg-white text-gray-800 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default FormPanel;