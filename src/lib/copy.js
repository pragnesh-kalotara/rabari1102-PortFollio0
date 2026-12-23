// Copying text to the clipboard, in the two ways browsers offer.

// The old way: select the text and run the copy command. It is finished by the time this returns.
// Focus goes back to where it was.
function copyNow(text) {
  const box = document.createElement('textarea')
  box.value = text
  box.readOnly = true // no keyboard slides up on a phone
  box.setAttribute('aria-hidden', 'true')
  Object.assign(box.style, { position: 'fixed', top: '0', left: '0', width: '1px', height: '1px', opacity: '0', fontSize: '16px' })
  const before = document.activeElement
  document.body.append(box)
  box.select()
  box.setSelectionRange(0, box.value.length)
  let done = false
  try {
    done = document.execCommand('copy')
  } catch {
    // Not allowed here: the clipboard API below may still work.
  }
  box.remove()
  before?.focus?.({ preventScroll: true })
  return done
}

// Calls then(copied). With the old way that happens inside the click that asked for it, so a chat
// window opened there is not taken for a pop-up; only where it fails does the newer clipboard API
// get its turn, a moment later. copied is false when the visitor has to copy the text themselves.
export function copyText(text, then) {
  if (copyNow(text)) then(true)
  else if (!navigator.clipboard) then(false)
  else
    navigator.clipboard.writeText(text).then(
      () => then(true),
      () => then(false),
    )
}
