import { useActionState, use } from 'react';

import { OpinionsContext } from '../store/opinions-context';
import Submit from './Submit';

export function NewOpinion() {
  const { addOpinion } = use(OpinionsContext);

  async function shareOpinionAction(prevState, formData) {
    const userName = formData.get('userName');
    const title = formData.get('title');
    const body = formData.get('body');

    let errors = [];

    if (!userName || userName.trim().length < 3) {
      errors.push('User name must be at least 3 characters long.');
    }

    if (!title || title.trim().length < 5) {
      errors.push('Title must be at least 5 characters long.');
    }

    if (!body || body.trim().length < 8 || body.trim().length > 500) {
      errors.push('Opinion body must be between 8 and 500 characters long.');
    }
    if (errors.length > 0) {
      return { errors, enteredValues: { userName, title, body } };
    }

    await addOpinion({ userName, title, body });
    // submit to backend
    return { errors: null };
  }

  const [state, formAction] = useActionState(shareOpinionAction, {
    errors: null,
  });

  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>
      <form action={formAction}>
        <div className="control-row">
          <p className="control">
            <label htmlFor="userName">Your Name</label>
            <input
              type="text"
              id="userName"
              name="userName"
              defaultValue={state.enteredValues?.userName}
            />
          </p>

          <p className="control">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              defaultValue={state.enteredValues?.title}
            />
          </p>
        </div>
        <p className="control">
          <label htmlFor="body">Your Opinion</label>
          <textarea
            id="body"
            name="body"
            rows={5}
            defaultValue={state.enteredValues?.body}
          ></textarea>
        </p>

        {state.errors && (
          <ul className="errors">
            {state.errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        )}

        <Submit />
      </form>
    </div>
  );
}
