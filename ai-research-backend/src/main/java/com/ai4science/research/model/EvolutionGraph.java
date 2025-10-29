package com.ai4science.research.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 技术演进图谱
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class EvolutionGraph {
    private List<GraphNode> nodes;
    private List<GraphEdge> edges;
}
