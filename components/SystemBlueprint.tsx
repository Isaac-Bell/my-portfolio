import React from 'react'

const nodes = [
  { className: 'node-api', number: '01', name: 'API', detail: 'request layer' },
  {
    className: 'node-service',
    number: '02',
    name: 'SERVICE',
    detail: 'business logic',
  },
  {
    className: 'node-queue',
    number: '03',
    name: 'STREAM',
    detail: 'real-time events',
  },
  { className: 'node-db', number: '04', name: 'DB', detail: 'data layer' },
]

const SystemBlueprint: React.FC = () => {
  return (
    <div className="blueprint" aria-hidden="true">
      <div className="blueprint-title">
        <span>STRUCTURE / SYSTEM</span>
        <span>REV 01</span>
      </div>

      <div className="blueprint-axis axis-top">
        {['A', 'B', 'C', 'D'].map((axis) => (
          <span key={axis}>{axis}</span>
        ))}
      </div>
      <div className="blueprint-axis axis-left">
        {['04', '03', '02', '01'].map((axis) => (
          <span key={axis}>{axis}</span>
        ))}
      </div>

      <div className="structure-frame">
        <div className="structure-bay structure-bay-one" />
        <div className="structure-bay structure-bay-two" />
        <div className="structure-bay structure-bay-three" />
        <div className="structure-bay structure-bay-four" />
        <div className="structure-cross cross-one" />
        <div className="structure-cross cross-two" />
      </div>

      <div className="system-route route-one" />
      <div className="system-route route-two" />
      <div className="system-route route-three" />

      {nodes.map((node) => (
        <div className={`system-node ${node.className}`} key={node.name}>
          <span>{node.number}</span>
          <strong>{node.name}</strong>
          <small>{node.detail}</small>
        </div>
      ))}

      <div className="blueprint-callouts">
        <span>GRID / BAYS</span>
        <span>SYSTEM NODES</span>
        <span>DATA LAYER</span>
      </div>

      <div className="blueprint-dimension dimension-horizontal">
        <span>3600</span>
        <span>5100</span>
        <span>6300</span>
      </div>
      <div className="blueprint-dimension dimension-vertical">
        <span>+12.600</span>
        <span>+8.400</span>
        <span>±0.000</span>
      </div>
    </div>
  )
}

export default SystemBlueprint
