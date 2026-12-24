import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { WhatsappIcon } from './ui/Icons'
import { profile } from '../data/site'

// A quiet shortcut to WhatsApp that appears once the visitor has scrolled a screen down,
// and steps aside when a contact section or the home page's closing shot (which have the same
// link) is on screen.
export default function WhatsAppFab() {
  const [show, setShow] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    // An observer watches the contact section, so scrolling never has to measure the page. The
    // section can arrive late (the home page loads its scenes as they come), so it is looked up
    // again on scroll.
    let contact = null
    let contactOnScreen = false
    const update = () => setShow(window.scrollY > window.innerHeight * 0.9 && !contactOnScreen)
    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              contactOnScreen = entries[entries.length - 1].isIntersecting
              update()
            },
            { rootMargin: '0px 0px -10% 0px' },
          )
        : null
    const onScroll = () => {
      const found = document.querySelector('#contact, #finale')
      if (found !== contact) {
        if (contact) io?.unobserve(contact)
        contact = found
        contactOnScreen = false
        if (contact) io?.observe(contact)
      }
      update()
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io?.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname])

  const text = encodeURIComponent("Hi Pragnesh, I found your website and I'd like to talk about a project.")

  return (
    <aside aria-label="Quick contact" data-behind-menu>
      <AnimatePresence>
        {show && (
          <motion.a
            className="fab"
            href={`https://wa.me/${profile.whatsapp}?text=${text}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Pragnesh on WhatsApp"
            initial={{ opacity: 0, y: 24, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          >
            <WhatsappIcon width={22} height={22} />
            <span>Chat on WhatsApp</span>
          </motion.a>
        )}
      </AnimatePresence>
    </aside>
  )
}
