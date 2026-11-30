export const evidenceClips = Array.from(
  { length: 20 },
  (_, index) => {
    const number = index + 1
    const tag = index % 2 === 0 ? 'Himass' : 'TanVuu'

    return {
      _id: `evidence-${String(number).padStart(3, '0')}`,
      title: `Synthetic Evidence ${number}`,
      tag,
      description: `Demonstration archive entry ${number} for pagination and filtering.`,
      synthetic: true,
    }
  }
)
