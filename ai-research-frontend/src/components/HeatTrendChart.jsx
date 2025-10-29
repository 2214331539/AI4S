// 生成矩形树图
// 形状优化放到以后再说
import React, { useState, useLayoutEffect, useRef } from 'react';
// 1. 导入完整的 D3 库
import * as d3 from 'd3'; 

// 导入 CSS 文件
import './HeatTrendChart.css';

/**
 * 辅助函数：生成热力颜色
 */
const getHeatColor = (value, min, max) => {
  const coldColor = [168, 192, 255]; // 浅蓝
  const hotColor = [90, 50, 150];   // 深紫
  const ratio = max === min ? 0 : (value - min) / (max - min);
  const r = Math.round(coldColor[0] + (hotColor[0] - coldColor[0]) * ratio);
  const g = Math.round(coldColor[1] + (hotColor[1] - coldColor[1]) * ratio);
  const b = Math.round(coldColor[2] + (hotColor[2] - coldColor[2]) * ratio);
  return `rgb(${r}, ${g}, ${b})`;
};

/**
 * 领域热度图 (D3 Treemap 布局) 组件
 */
const HeatTrendChart = ({ data }) => {
  const [layoutNodes, setLayoutNodes] = useState([]);
  const containerRef = useRef(null);

  // --- 计算 Treemap 布局 ---
  useLayoutEffect(() => {
    if (!data || data.length === 0 || !containerRef.current) {
      setLayoutNodes([]); 
      return;
    }

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    
    if (width === 0 || height === 0) {
      return;
    }

    const values = data.map(d => d.value);
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);

    // --- ⬇️ **这里是修正点** ⬇️ ---
    // 5. 使用 d3.treemap()
    const treemapLayout = d3.treemap() 
      .size([width, height])
      .padding(4);

    const rootData = {
      name: 'root',
      children: data,
    };

    // --- ⬇️ **这里是修正点** ⬇️ ---
    // 6. 使用 d3.hierarchy()
    const root = d3.hierarchy(rootData)
      .sum(d => d.value) 
      .sort((a, b) => b.value - a.value);

    treemapLayout(root);

    const nodes = root.leaves().map(leaf => ({
      ...leaf.data,
      x0: leaf.x0,
      y0: leaf.y0,
      x1: leaf.x1,
      y1: leaf.y1,
      width: leaf.x1 - leaf.x0,
      height: leaf.y1 - leaf.y0,
      color: getHeatColor(leaf.data.value, minValue, maxValue),
    }));
    
    setLayoutNodes(nodes);

  }, [data, containerRef.current]); 

  // --- 3. 渲染 ---
  if (!data || data.length === 0) {
    return <div className="empty-chart-container">暂无热力数据</div>;
  }

  return (
    <div className="treemap-container" ref={containerRef}>
      {layoutNodes.map((node) => {
        const nameFontSize = Math.min(Math.max(node.width / 10, 10), 18);
        const valueFontSize = Math.min(Math.max(node.width / 12, 9), 14);

        return (
          <div
            key={node.name}
            className="treemap-card"
            title={`${node.name}: ${node.value}`}
            style={{
              top: `${node.y0}px`,
              left: `${node.x0}px`,
              width: `${node.width}px`,
              height: `${node.height}px`,
              backgroundColor: node.color,
            }}
          >
            {node.width > 50 && node.height > 30 && (
              <>
                <span 
                  className="card-name"
                  style={{ fontSize: `${nameFontSize}px` }}
                >
                  {node.name}
                </span>
                <span 
                  className="card-value"
                  style={{ fontSize: `${valueFontSize}px` }}
              S >
                  {node.value}
                </span>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default HeatTrendChart;