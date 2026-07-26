import React from 'react'

const MatrixBackground: React.FC = () => {
  const columns = [
    '010010110101',
    '101100101001',
    '001011010110',
    '110010010101',
    '011101001010',
    '100101101100',
    '001100101101',
    '110101001011',
  ]

  return (
    <div className="matrix-background" aria-hidden="true">
      {columns.map((column, index) => (
        <span key={column} style={{ animationDelay: `${index * -0.7}s` }}>
          {column.repeat(8)}
        </span>
      ))}
    </div>
  )
}

export default MatrixBackground
