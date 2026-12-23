import { Component } from 'react'
import { WhatsappIcon } from './ui/Icons'
import { profile } from '../data/site'

// The last resort. If a script error takes the page down, the visitor gets a plain page with every
// way to reach me instead of an empty screen. The links are ordinary ones, because nothing of the
// app can be relied on here, and the error itself is not reported to anyone.
export default class Crash extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main id="main" className="notfound">
        <div className="container notfound-inner">
          <h1 className="notfound-title">This page has stopped working.</h1>
          <p className="notfound-sub">
            Reloading usually helps. You can also reach me directly: call {profile.phone}, write to {profile.email} or message me on WhatsApp.
          </p>
          <div className="hero-ctas">
            <a href="/" className="btn btn-primary btn-lg">
              Back home
            </a>
            <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-ghost btn-lg">
              <WhatsappIcon width={18} height={18} /> WhatsApp
            </a>
            <a href={profile.phoneHref} className="btn btn-ghost btn-lg">
              Call
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost btn-lg">
              Email
            </a>
          </div>
        </div>
      </main>
    )
  }
}
