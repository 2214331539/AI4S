import React, { useCallback, useMemo } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';
import './EvolutionGraph.css';

const EvolutionGraph = ({ data }) => {
  if (!data || !data.nodes || data.nodes.length === 0) {
    return <div>暂无数据</div>;
  }

  // 将后端数据转换为React Flow格式
  const initialNodes = useMemo(() => {
    return data.nodes.map((node, index) => {
      // 计算节点位置 - 使用圆形布局
      const angle = (2 * Math.PI * index) / data.nodes.length;
      const radius = 150;
      const centerX = 250;
      const centerY = 200;
      
      return {
        id: node.id,
        type: 'default',
        data: { label: node.label },
        position: {
          x: centerX + radius * Math.cos(angle),
          y: centerY + radius * Math.sin(angle)
        },
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: '2px solid #764ba2',
          borderRadius: '8px',
          padding: '12px 16px',
          fontSize: '12px',
          fontWeight: '500',
          minWidth: '180px',
          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
        }
      };
    });
  }, [data.nodes]);

  const initialEdges = useMemo(() => {
    return data.edges.map((edge, index) => ({
      id: `e${index}-${edge.source}-${edge.target}`,
      source: edge.source,
      target: edge.target,
      type: 'smoothstep',
      animated: true,
      style: {
        stroke: '#764ba2',
        strokeWidth: 2,
      },
      markerEnd: {
        type: 'arrowclosed',
        color: '#764ba2',
      },
    }));
  }, [data.edges]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="evolution-graph-container">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        attributionPosition="bottom-left"
      >
        <Background color="#f3f4f6" gap={16} />
        <Controls />
        <MiniMap
          nodeColor={(node) => '#667eea'}
          maskColor="rgba(0, 0, 0, 0.1)"
          style={{
            background: '#f9fafb',
            border: '1px solid #e5e7eb',
          }}
        />
      </ReactFlow>
    </div>
  );
};

export default EvolutionGraph;
