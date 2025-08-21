import { useForm } from 'react-hook-form';
import './App.css';

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  function onSubmit(data) {
    console.log('Form submitted successfully', data);
  }

  return (
    <div className="form-container">
      <h1 className="form-title">React Hook Form</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="form-box">
        {/* First Name */}
        <div className="form-group">
          <label>First Name</label>
          <input
            className="form-input"
            {...register('firstName', {
              required: 'First name is required',
              minLength: { value: 3, message: 'Minimum 3 letters' },
              maxLength: { value: 6, message: 'Maximum 6 letters' },
            })}
          />
          {errors.firstName && (
            <span className="error">{errors.firstName.message}</span>
          )}
        </div>

        {/* Middle Name */}
        <div className="form-group">
          <label>Middle Name</label>
          <input className="form-input" {...register('middleName')} />
        </div>

        {/* Last Name */}
        <div className="form-group">
          <label>Last Name</label>
          <input
            className="form-input"
            {...register('lastName', {
              required: 'Last name is required',
              pattern: {
                value: /^[A-Za-z]+$/i,
                message: 'Only alphabets allowed',
              },
            })}
          />
          {errors.lastName && (
            <span className="error">{errors.lastName.message}</span>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}

export default App;
