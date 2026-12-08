import React from 'react';

export default function TutorialCoach({
  isOpen,
  stepIndex,
  steps,
  onPrevStep,
  onNextStep,
  onSelectStep,
  onRunStepAction,
  onExitTutorial
}) {
  if (!isOpen) return null;

  const step = steps[stepIndex] || steps[0];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;

  return (
    <section className="tutorial-coach" aria-label="Interactive Guided Tutorial">
      <div className="tutorial-header">
        <div>
          <span className="tutorial-badge">{step.badge}</span>
          <span className="tutorial-ruleref">{step.ruleRef}</span>
        </div>
        <button className="btn" style={{ padding: '0.2rem 0.55rem', fontSize: '0.72rem' }} onClick={onExitTutorial}>
          ✕ Exit Tutorial
        </button>
      </div>

      <h2 className="font-stencil" style={{ margin: '0.35rem 0 0.5rem', fontSize: '1.15rem', color: '#f6eed7' }}>
        {step.title}
      </h2>

      <ul className="tutorial-bullets">
        {step.bullets.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>

      <div className="tutorial-action-bar">
        <div className="tutorial-prompt">
          <strong>YOUR MOVE:</strong> {step.actionPrompt}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          <button
            className="btn"
            disabled={isFirst}
            onClick={onPrevStep}
            style={{ padding: '0.35rem 0.7rem' }}
          >
            ◀ Back
          </button>

          {!isLast && (
            <button
              className="btn btn-active"
              onClick={() => onRunStepAction(step)}
              style={{ padding: '0.35rem 0.8rem' }}
            >
              ⚡ {step.demoLabel}
            </button>
          )}

          <button
            className="btn btn-crimson"
            onClick={isLast ? onExitTutorial : onNextStep}
            style={{ padding: '0.35rem 0.85rem' }}
          >
            {isLast ? '★ Continue Playing Patrol' : 'Next Step ▶'}
          </button>
        </div>
      </div>

      {/* Step Dots */}
      <div className="tutorial-dots">
        {steps.map((s, idx) => (
          <button
            key={s.id}
            className={`tutorial-dot ${idx === stepIndex ? 'active' : idx < stepIndex ? 'done' : ''}`}
            onClick={() => onSelectStep(idx)}
            title={`Step ${s.id}: ${s.title}`}
          >
            {s.id}
          </button>
        ))}
      </div>
    </section>
  );
}
