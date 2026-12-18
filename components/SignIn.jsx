import {
  signInWithGoogle,
  signInWithGithub,
  signInWithTwitter,
  signinAnonymously,
} from "../firebase/firebase.utils";
import {
  faGoogle,
  faGithub,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function SignIn() {
  return (
    <div className="signin-page">
      <section className="signin-copy">
        <div className="signin-brand">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>Pixelated Year</span>
        </div>
        <div className="signin-heading">
          <span className="eyebrow">Your year, in pixels</span>
          <h1>Make every day count.</h1>
          <p>
            Turn your year into a clear, colorful record of movement, effort,
            and progress.
          </p>
        </div>
        <div className="signin-preview" aria-hidden="true">
          {[...Array(42)].map((_, index) => (
            <span
              key={index}
              style={{
                "--preview-color":
                  index % 9 === 0
                    ? "#600538"
                    : index % 5 === 0
                    ? "#e83b36"
                    : index % 3 === 0
                    ? "#ff8606"
                    : index % 2 === 0
                    ? "#ede900"
                    : "#343b43",
              }}
            />
          ))}
        </div>
      </section>
      <section className="signin-panel">
        <div className="login-card">
          <div>
            <span className="signin-kicker">Welcome back</span>
            <h2>Start tracking</h2>
          </div>
          <div className="login-actions">
            <button onClick={signInWithGoogle} className="provider-button">
              <FontAwesomeIcon icon={faGoogle} />
              <span className="button-title">Continue with Google</span>
            </button>
            <button onClick={signInWithGithub} className="provider-button">
              <FontAwesomeIcon icon={faGithub} />
              <span className="button-title">Continue with GitHub</span>
            </button>
          </div>
          <div className="signin-divider"><span>or</span></div>
          <button onClick={signinAnonymously} className="preview-button">
            <FontAwesomeIcon icon={faEye} />
            <span className="button-title">Explore as guest</span>
          </button>
        </div>
      </section>
    </div>
  );
}
