const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function submitContactForm(formData) {
  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message || 'Your message could not be sent. Please try again.');
  }

  return result;
}
