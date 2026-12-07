import { Check, X } from 'lucide-react'
import Reveal from './ui/Reveal'
import { aiHonesty } from '../data/services'

// "What AI does / what I never let it do". Shown on /about.
export function AiHonesty() {
  return (
    <Reveal className="ai-honesty">
      <div className="ai-col">
        <h3>
          What AI does <em>in my workflow</em>
        </h3>
        <ul>
          {aiHonesty.does.map((d) => (
            <li key={d}>
              <span className="ai-mark">
                <Check size={14} strokeWidth={3} />
              </span>
              {d}
            </li>
          ))}
        </ul>
      </div>
      <div className="ai-col is-never">
        <h3>
          What I never let it <em>do</em>
        </h3>
        <ul>
          {aiHonesty.doesnt.map((d) => (
            <li key={d}>
              <span className="ai-mark">
                <X size={14} strokeWidth={3} />
              </span>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}
