import api from './api';

export const getReports = (params) => api.get('/reports', { params }).then((r) => r.data);
export const getMyReports = () => api.get('/reports/mine').then((r) => r.data);
export const getReport = (id) => api.get(`/reports/${id}`).then((r) => r.data);
export const deleteReport = (id) => api.delete(`/reports/${id}`);

// Reports with a photo are sent as multipart/form-data; the API uploads it to Cloudinary.
function buildFormData({ title, description, category, locationText, imageUri, status }) {
  const form = new FormData();
  form.append('title', title);
  form.append('description', description);
  form.append('category', category);
  form.append('locationText', locationText);
  if (status) form.append('status', status); // only sent when editing
  if (imageUri && !imageUri.startsWith('http')) {
    const name = imageUri.split('/').pop() || 'photo.jpg';
    const ext = name.split('.').pop()?.toLowerCase();
    form.append('image', { uri: imageUri, name, type: ext === 'png' ? 'image/png' : 'image/jpeg' });
  }
  return form;
}

const multipart = { headers: { 'Content-Type': 'multipart/form-data' }, transformRequest: (d) => d };

export const createReport = (data) => api.post('/reports', buildFormData(data), multipart).then((r) => r.data);
export const updateReport = (id, data) => api.put(`/reports/${id}`, buildFormData(data), multipart).then((r) => r.data);
