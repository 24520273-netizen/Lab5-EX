import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

describe('Testing environment', () => {
  it('supports React rendering and accessible DOM assertions', () => {
    render(<button type="button">Workspace ready</button>)

    expect(
      screen.getByRole('button', { name: 'Workspace ready' })
    ).toBeInTheDocument()
  })
})
