import { memo } from 'react'
import { useAppDispatch } from '../context/useAppContext'

const ThemeToggle = memo(function ThemeToggle() {
  const dispatch = useAppDispatch()

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
    >
      Toggle theme
    </button>
  )
})

export default ThemeToggle
