const form = document.querySelector('.feedback-form');

const storageKey = 'feedback-form-state';

const formData = { email: '', message: '' };

form.addEventListener('input', event => {
  const { name, value } = event.target;
  if (name in formData) {
    formData[name] = value.trim();
    localStorage.setItem(storageKey, JSON.stringify(formData));
  }
});

const savedData = localStorage.getItem(storageKey);
if (savedData) {
  const parsed = JSON.parse(savedData);
  formData.email = parsed.email ?? '';
  formData.message = parsed.message ?? '';

  form.elements.email.value = formData.email;
  form.elements.message.value = formData.message;
}

form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formData.email || formData.message === '') {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);

  localStorage.removeItem(storageKey);
  form.reset();
  formData.email = '';
  formData.message = '';
});
