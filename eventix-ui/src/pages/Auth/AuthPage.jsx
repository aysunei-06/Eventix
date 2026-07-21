import { useState } from 'react';
import AuthForm from '../../components/auth/AuthForm';
import styles from './AuthPage.module.css';

export default function AuthPage({ initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleSubmit = async (values) => {
    setSubmitting(true);
    setServerError('');
    try {
      // Wire to the real endpoints once the backend is live:
      // POST /api/auth/login    { email, password }
      // POST /api/auth/register { name, email, phone, password }
      await new Promise((resolve) => setTimeout(resolve, 700));
      console.log(`${mode} submitted`, values);
      // On success: store the auth token and redirect home.
    } catch {
      setServerError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.backdrop} />
      <div className={`${styles.content} container`}>
        <a href="/" className={styles.logo}>
          <span className={styles.logoMark}>●</span>
          Stage<span className={styles.logoAccent}>hold</span>
        </a>

        <div className={styles.card}>
          <div className={styles.perforation} aria-hidden="true">
            <span className={styles.notch} data-side="left" />
            <span className={styles.notch} data-side="right" />
          </div>
          <h1 className={styles.title}>{mode === 'register' ? 'Create your account' : 'Welcome back'}</h1>
          <p className={styles.subtitle}>
            {mode === 'register'
              ? 'Sign up to book tickets and manage your orders in one place.'
              : 'Sign in to view your tickets and continue checkout.'}
          </p>

          <AuthForm
            mode={mode}
            onModeChange={setMode}
            onSubmit={handleSubmit}
            submitting={submitting}
            serverError={serverError}
          />
        </div>

        <a href="/" className={styles.backLink}>&larr; Back to Stagehold</a>
      </div>
    </div>
  );
}
