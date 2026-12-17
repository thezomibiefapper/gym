import { Sparkle } from './Icons';

const ITEMS = ['Strength', 'CrossFit', 'Cardio', 'Zumba', 'Yoga'];

export function Marquee() {
  const groups = [0, 1, 2, 3];
  return (
    <div className="marquee" role="marquee" aria-label="Training options: Strength, CrossFit, Cardio, Zumba and Yoga">
      <div className="mq-track" aria-hidden="true">
        {groups.map((g) => (
          <div className="mq-group" key={g}>
            {ITEMS.map((item) => (
              <span key={item}>
                {item}
                <Sparkle />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
