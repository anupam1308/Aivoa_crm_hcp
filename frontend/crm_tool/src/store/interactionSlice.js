import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  formData: {
    hcp_name: '',
    topic: '',
    sentiment: 'Neutral',
    materials_shared: '',
    notes: ''
  },
  chatMessages: [
    { sender: 'ai', text: 'Hello! I am your AI assistant. Tell me about your HCP interaction today.' }
  ]
};

export const interactionSlice = createSlice({
  name: 'interaction',
  initialState,
  reducers: {
    setFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    updateFormField: (state, action) => {
      const { field, value } = action.payload;
      state.formData[field] = value;
    },
    addChatMessage: (state, action) => {
      state.chatMessages.push(action.payload);
    },
    clearForm: (state) => {
      state.formData = initialState.formData;
    }
  }
});

export const { setFormData, updateFormField, addChatMessage, clearForm } = interactionSlice.actions;
export default interactionSlice.reducer;