package com.ai4science.research.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 技术演进图谱边
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class GraphEdge {
    private String source;
    private String target;
}
