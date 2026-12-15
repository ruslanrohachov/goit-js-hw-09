const form = document.querySelector('.feedback-form');

const storageKey = 'feedback-form-state';

const formState = { email: '', message: '' };

form.addEventListener('input', event => {
  const { name, value } = event.target;
  if (name in formState) {
    formState[name] = value.trim();
    localStorage.setItem(storageKey, JSON.stringify(formState));
  }
});

const savedData = localStorage.getItem(storageKey);
if (savedData) {
  const parsed = JSON.parse(savedData);
  formState.email = parsed.email ?? '';
  formState.message = parsed.message ?? '';

  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formState.email || formState.message === '') {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);

  localStorage.removeItem(storageKey);
  form.reset();
  formState.email = '';
  formState.message = '';
});
