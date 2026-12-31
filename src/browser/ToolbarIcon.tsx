const SHAPES = {
  back: <path d="M9 2 3 8l6 6v-4h5V6H9z" fill="#35a23c" stroke="#0d4d13" />,
  forward: <path d="m7 2 6 6-6 6v-4H2V6h5z" fill="#35a23c" stroke="#0d4d13" />,
  refresh: (
    <>
      <path d="M3 9a5 5 0 1 0 1.500-4.500" fill="none" stroke="#0d4d13" strokeWidth="3" />
      <path d="M3 9a5 5 0 1 0 1.500-4.500" fill="none" stroke="#35a23c" strokeWidth="1.500" />
      <path d="M2 1.500v5h5z" fill="#35a23c" stroke="#0d4d13" />
    </>
  ),
  home: (
    <>
      <path d="M3.500 8v6h9V8" fill="#fff3c4" stroke="#5a4210" />
      <path d="M1 8.500 8 2l7 6.500z" fill="#c8402e" stroke="#5e130a" />
      <path d="M7 14v-4h2.500v4" fill="#7a5a1c" />
    </>
  ),
}

export function ToolbarIcon({ name }: { name: keyof typeof SHAPES }) {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true">
      {SHAPES[name]}
    </svg>
  )
}
